import * as React from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { DayPicker } from "react-day-picker"
// import 'react-day-picker/style.css'
import './calendar.css'

export type CalendarProps = React.ComponentProps<typeof DayPicker>

function Calendar({
  className,
  classNames,
  showOutsideDays = true,
  ...props
}: CalendarProps) {
  return (
    <div style={{ 
      backgroundColor: 'var(--color-white)',
    }}>
      <DayPicker
        showOutsideDays={showOutsideDays}
        className={className}
        classNames={{
          months: "flex flex-col sm:flex-row gap-3",
          month: "space-y-2",
          caption: "flex justify-center pt-0 relative items-center mb-1 px-8",
          caption_label: "px-1",
          nav: "flex items-center gap-1",
          button_previous: "absolute left-0 h-8 w-8 bg-transparent p-0 inline-flex items-center justify-center rounded-lg transition-all",
          button_next: "absolute right-0 h-8 w-8 bg-transparent p-0 inline-flex items-center justify-center rounded-lg transition-all",
          month_grid: "w-full border-collapse mt-1",
          weekdays: "flex mb-1",
          weekday: "rounded-md w-8 text-center",
          week: "flex w-full mt-1",
          day: "h-8 w-8 text-center p-0 relative",
          day_button: "h-8 w-8 p-0 rounded-full transition-colors cursor-pointer inline-flex items-center justify-center",
          ...classNames,
        }}
        components={{
          Chevron: ({ orientation }) => {
            const Icon = orientation === 'left' ? ChevronLeft : ChevronRight;
            return <Icon className="h-5 w-5" />;
          },
        }}
        {...props}
      />
    </div>
  )
}
Calendar.displayName = "Calendar"

export { Calendar }