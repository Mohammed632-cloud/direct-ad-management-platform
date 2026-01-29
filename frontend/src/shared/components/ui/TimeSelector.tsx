import React, { useState, useEffect, useMemo } from "react";
import { SimpleSelect } from "./SimpleSelect";
import { formatTime } from "@/utils/dateFormatters";

type TimeSelectorProps = {
  value?: string;
  onChange: (value: string | undefined) => void;
  className?: string;
  activityType?: string; // Used to determine if "Now" should be shown for Calls
  scheduledDate?: string; // Used to filter future times when date is today
};

type TimeOption = { value: string; display: string };

/**
 * Generates time options in 30-minute intervals (matching arrayOfTimes from CreateActivity.js)
 * Returns times in 12-hour format (e.g., "12:00 AM", "12:30 AM", etc.)
 */
const generateTimeArray = (timeInterval: number = 30): string[] => {
  const times: string[] = [];
  const ap = ["AM", "PM"];
  let tt = 0; // start time in minutes

  // Loop to increment the time and push results in array
  while (tt < 24 * 60) {
    const hh = Math.floor(tt / 60); // getting hours of day in 0-24 format
    const mm = tt % 60; // getting minutes of the hour
    const timeStr =
      ("0" + (hh % 12 === 0 ? 12 : hh % 12)).slice(-2) +
      ":" +
      ("0" + mm).slice(-2) +
      " " +
      ap[Math.floor(hh / 12)]; // pushing data in array in [00:00 - 12:00 AM/PM format]
    times.push(timeStr);
    tt = tt + timeInterval;
  }
  return times;
};

/**
 * Converts 12-hour format time string to 24-hour format (HH:mm)
 * Example: "02:30 PM" -> "14:30"
 */
const convertTo24HourFormat = (time12Hour: string): string => {
  const [time, period] = time12Hour.split(/([APMapm]{2})/);
  const [hours, minutes] = time.split(':').map(Number);
  let formattedHours = hours;
  
  if (period && period.toUpperCase() === 'PM' && hours < 12) {
    formattedHours += 12;
  } else if (period && period.toUpperCase() === 'AM' && hours === 12) {
    formattedHours = 0;
  }

  return `${String(formattedHours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`;
};

/**
 * Converts 24-hour format time string to 12-hour format
 * Example: "14:30" -> "02:30 PM"
 */
const convertTo12HourFormat = (time24Hour: string): string => {
  const [hours, minutes] = time24Hour.split(':').map(Number);
  const period = hours >= 12 && hours < 24 ? "PM" : "AM";
  const displayHour = hours % 12 === 0 ? 12 : hours % 12;
  return `${String(displayHour).padStart(2, '0')}:${String(minutes).padStart(2, '0')} ${period}`;
};

const TimeSelector = ({ value, onChange, className = "", activityType, scheduledDate }: TimeSelectorProps) => {
  const [currentTime, setCurrentTime] = useState<Date>(new Date());

  // Update current time every minute
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000); // Update every minute

    return () => clearInterval(timer);
  }, []);

  // Get current time formatted (matches formatTime() from CreateActivity.js)
  // This rounds to nearest 30 minutes: if minutes > 2, rounds up to next hour with :00, else rounds to :30
  const getCurrentFormattedTime = (): string => {
    return formatTime(); // Uses the utility function that matches CreateActivity.js behavior
  };

  // Generate time options array (30-minute intervals in 12-hour format)
  const timeArray = useMemo(() => generateTimeArray(30), []);

  // Process time options: show "Now" for Calls when time matches current time, and show times from "Now" onwards
  const processedTimeOptions = useMemo(() => {
    const currentFormattedTime = getCurrentFormattedTime();
    const currentTime12Hour = currentFormattedTime;

    // Find the index of the current rounded time in the array
    const currentTimeIndex = timeArray.findIndex((timeValue) => timeValue === currentTime12Hour);

    // If current time found, show only from that time onwards (including "Now")
    // Otherwise, show all times
    const timesToShow = currentTimeIndex >= 0
      ? timeArray.slice(currentTimeIndex)
      : timeArray;

    // Map times and show "Now" for Calls activity type when time matches current time
    const dropDownItems = timesToShow.map((timeValue) => {
      const shouldShowNow = activityType === 'Calls' && timeValue === currentTime12Hour;
      return {
        Display: shouldShowNow ? "Now" : timeValue,
        Value: timeValue
      };
    });

    // Just return "Now" + all future times from the rounded current slot
    return dropDownItems.map(item => ({ value: item.Value, label: item.Display }));
  }, [timeArray, activityType, currentTime]);

  // Convert value between 12-hour (display) and 24-hour (storage) formats
  const handleValueChange = (selectedValue: string | undefined) => {
    if (!selectedValue) {
      onChange(undefined);
      return;
    }

    // If "Now" is selected, get the current formatted time and convert to 24-hour
    if (selectedValue === "Now" || (activityType === 'Calls' && selectedValue === getCurrentFormattedTime())) {
      // Use formatTime() to get the rounded time, then convert to 24-hour format
      const currentFormattedTime = getCurrentFormattedTime();
      const time24Hour = convertTo24HourFormat(currentFormattedTime);
      onChange(time24Hour);
      return;
    }

    // Convert 12-hour format to 24-hour format for storage
    const time24Hour = convertTo24HourFormat(selectedValue);
    onChange(time24Hour);
  };

  // Convert stored 24-hour format value to 12-hour format for display
  const getDisplayValue = (): string | undefined => {
    if (!value) return undefined;

    // If value is already in 12-hour format (contains AM/PM), use it directly
    if (value.includes('AM') || value.includes('PM') || value.includes('am') || value.includes('pm')) {
      return value;
    }

    // Convert 24-hour format to 12-hour format
    return convertTo12HourFormat(value);
  };

  const displayValue = getDisplayValue();
  const currentFormattedTime = getCurrentFormattedTime();

  // If value matches current time and activityType is Calls, show "Now"
  const selectValue = displayValue === currentFormattedTime && activityType === 'Calls' 
    ? "Now" 
    : displayValue || undefined;

  return (
    <SimpleSelect
      value={selectValue}
      placeholder="Time"
      options={processedTimeOptions}
      onChange={handleValueChange}
      clearable={true}
      className={className}
    />
  );
};

export default TimeSelector;


