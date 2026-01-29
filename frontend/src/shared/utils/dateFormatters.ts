import { isWindowTopAccessible } from "./pageNavigation";

// Ambient declarations for globals available at runtime
// These are declared to satisfy TypeScript without introducing runtime changes
declare const moment: (input?: unknown) => { format: (mask: string) => string };
declare function format(date: Date | string, mask: string): string;

declare global {
  interface Window {
    MMClientMessage?: Record<string, string>;
  }
}

export const getGlobalMessage = (code: string): string | undefined => {
  // Used `window.top` instead of `window` is to reuse `MMClientMessage` loaded in `Home.aspx` page
  const messageWindow: Window = isWindowTopAccessible() ? (window.top as Window) : window;
  return (
    (messageWindow.MMClientMessage && messageWindow.MMClientMessage[code]) ||
    (code == "MMCurrency" && ("$" as unknown as string)) ||
    undefined
  );
};

// This is especially used to pass the value to the DB
export const getIsoDate = (dateString: string | Date | undefined | null): string => {
  return formatDate(getMDYFormat(dateString as string | Date), "mm/dd/yyyy");
};

export const formatDateWithTime = (dateString: string | number | Date): string => {
  const date = new Date(dateString);
  let hours = date.getHours();
  const minutes = date.getMinutes();
  const ampm = hours >= 12 ? "PM" : "AM";

  // Convert 24-hour format to 12-hour format
  hours = hours % 12;
  hours = hours ? hours : 12; // Handle midnight (0) and noon (12)

  // Pad with leading zeros if necessary
  const formattedMonth = (date.getMonth() + 1).toString().padStart(2, "0");
  const formattedDate = date.getDate().toString().padStart(2, "0");
  const formattedHours = hours.toString().padStart(2, "0");
  const formattedMinutes = minutes.toString().padStart(2, "0");

  const strTime = formattedHours + ":" + formattedMinutes + " " + ampm;
  return formattedMonth + "/" + formattedDate + "/" + date.getFullYear() + " " + strTime;
};

// used to format in MM/dd/yyyy or dd/MM/yyyy format
export const formatDate = function (
  dateString: string | Date,
  formatStr?: string,
  daysToMinus: number = 0,
  showUntilCancelled: boolean = false
): string {
  let format = formatStr;
  if (!format) {
    format = getDateFormat();
  }
  if (!dateString) {
    return "";
  }

  let processedDateString: string | Date = dateString;
  // Replace hyphens with slashes to ensure the date string is parsed as local time, not UTC,
  // only if the dateString is in yyyy-mm-dd format without time.
  // This prevents issues where the date might shift by a day due to timezone differences when only a date (without time) is provided.
  const dateFormatRegex = /^\d{4}-\d{2}-\d{2}$/;
  if (typeof dateString === "string" && dateFormatRegex.test(dateString)) {
    processedDateString = dateString.replace(/-/g, "/");
  }
  const dateValue = new Date(processedDateString);
  let dd: number | string = dateValue.getDate() - daysToMinus;
  let MM: number | string = dateValue.getMonth() + 1;
  const yyyy = dateValue.getFullYear();

  if (showUntilCancelled && yyyy === 9999) {
    return "Until Cancelled";
  }

  if (typeof dd === "number" && dd < 10) {
    dd = `0${dd}`;
  }

  if (typeof MM === "number" && MM < 10) {
    MM = `0${MM}`;
  }

  if (format.toLowerCase() === "dd/mm/yyyy") {
    return `${dd}/${MM}/${yyyy}`;
  } else if (format.toLowerCase() === "yyyy-mm-dd") {
    return `${yyyy}-${MM}-${dd}`;
  } else if (format.toLowerCase() === "mm-dd-yyyy") {
    return `${MM}-${dd}-${yyyy}`;
  } else {
    return `${MM}/${dd}/${yyyy}`;
  }
};

export const getDateFormat = function (): string {
  return getGlobalMessage("MMExtDateFormat") === "d/m/Y" ? "dd/MM/yyyy" : "MM/dd/yyyy";
};

// Converts YYYY-MM-DD to MM/DD/YYYY
export const getMDYFormat = (dateString: string | Date | undefined | null): string => {
  try {
    if (dateString === "" || dateString == null) {
      return "";
    }
    if (Object.prototype.toString.call(dateString) === "[object Date]") {
      const d = dateString as Date;
      const dd = d.getDate();
      const MM = d.getMonth() + 1;
      const yyyy = d.getFullYear();
      return `${MM}/${dd}/${yyyy}`;
    }
    const ds = (dateString as string).split("T")[0]; // remove timestamp from date string
    // Firefox will be unable to convert mm-dd-yyyy via new Date("05-30-2022"), so replace hyphen (-) with slash (/)
    return moment(ds.replace(/-/g, "/")).format("MM/DD/YYYY");
  } catch (error) {
    // eslint-disable-next-line no-console
    console.log("error occured in getMDYFormat method", error);
    return dateString as unknown as string;
  }
};

export const getDbDateFormat = (): string => {
  return "MM/dd/yyyy";
};

export const getYMDFormat = (): string => {
  return "yyyy-mm-dd";
};

export const formatDateAsString = (value: string | Date): string => {
  return format(formatDate(value, getDbDateFormat()), "MMMM D, YYYY");
};

export const formatLongDate = function (
  dateString?: string | Date,
  format: string = getDateFormat()
): string {
  if (
    dateString &&
    !(
      dateString.toString().indexOf("1900") > -1 ||
      dateString.toString().indexOf("1970") > -1 ||
      dateString.toString().indexOf("0001") > -1
    )
  ) {
    const dateValue = new Date(dateString);
    if (format === "mmmm-dd") {
      return dateValue.toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
      });
    } else if (format === "mmm-yyyy") {
      return dateValue.toLocaleDateString("en-US", {
        month: "short",
        year: "numeric",
      });
    }
    // else if(format==='mmm-dd-yyyy')
    else {
      return dateValue.toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      });
    }
  } else return "";
};

export const formatTime = function (dateString?: string | number | Date): string {
  let date = new Date();
  let from = "";
  if (dateString !== undefined) {
    date = new Date(dateString);
    from = "renderDate";
  }
  let hours = date.getHours();
  let minutes: string | number = date.getMinutes();
  minutes = (minutes as number) < 10 ? "0" + minutes : minutes;

  minutes = minutes.toString();
  if (from === "") {
    if (parseInt(minutes[0]) > 2) {
      hours++;
      minutes = "00";
    } else minutes = "30";
  }
  const ampm = hours >= 12 && hours < 24 ? "PM" : "AM";
  const strTime =
    ("0" + (hours % 12 == 0 ? 12 : (hours % 12))).slice(-2) +
    ":" +
    minutes +
    " " +
    ampm;
  return strTime;
};

export const calculateDaysBetween = (date1: string | Date, date2: string | Date): number => {
  // Parse dates and normalize to midnight UTC to avoid timezone issues
  const d1 = new Date(date1);
  const d2 = new Date(date2);

  // Set both dates to midnight to ensure we're comparing full days
  d1.setUTCHours(0, 0, 0, 0);
  d2.setUTCHours(0, 0, 0, 0);

  // Calculate the difference in milliseconds
  const diffTime = Math.abs(d2.getTime() - d1.getTime());

  // Convert milliseconds to days (more accurate than ceil)
  const diffDays = Math.round(diffTime / (1000 * 60 * 60 * 24));

  return diffDays;
};


