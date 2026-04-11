import { DatePicker } from 'antd'
import type { Dayjs } from 'dayjs'

const { RangePicker } = DatePicker

type DateRangeValue = {
	dateFrom?: string
	dateTo?: string
}

interface FilterByDateProps {
	onChange: (dates: DateRangeValue) => void
}

export const FilterByDate = ({ onChange }: FilterByDateProps) => {
	const handleDateChange = (
		dates: [Dayjs | null, Dayjs | null] | null,
		dateStrings: [string, string]
	) => {
		if (dates && dates[0] && dates[1]) {
			onChange({ dateFrom: dateStrings[0], dateTo: dateStrings[1] })
		} else {
			onChange({})
		}
	}

	return (
		<RangePicker
			format='YYYY-MM-DD'
			onChange={handleDateChange}
			className='filter-by-date'
			placeholder={['С', 'По']}
		/>
	)
}
