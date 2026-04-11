import { DatePicker } from 'antd'
import type { Dayjs } from 'dayjs'
import { useState } from 'react'

type DateRangeValue = {
	dateFrom?: string
	dateTo?: string
}

interface FilterByDateProps {
	onChange: (dates: DateRangeValue) => void
}

export const FilterByDate = ({ onChange }: FilterByDateProps) => {
	const [dateFrom, setDateFrom] = useState<Dayjs | null>(null)
	const [dateTo, setDateTo] = useState<Dayjs | null>(null)

	const emitRange = (from: Dayjs | null, to: Dayjs | null) => {
		if (from && to) {
			onChange({
				dateFrom: from.format('YYYY-MM-DD'),
				dateTo: to.format('YYYY-MM-DD')
			})
			return
		}

		onChange({})
	}

	const handleFromChange = (value: Dayjs | null) => {
		setDateFrom(value)
		emitRange(value, dateTo)
	}

	const handleToChange = (value: Dayjs | null) => {
		setDateTo(value)
		emitRange(dateFrom, value)
	}

	return (
		<div className='filter-by-date'>
			<span className='filter-by-date__label'>Матчи с</span>
			<DatePicker
				value={dateFrom}
				onChange={handleFromChange}
				format='YYYY-MM-DD'
				className='filter-by-date__input'
				placeholder=''
				suffixIcon={
					<img
						src='/coolicon.svg'
						alt=''
						aria-hidden='true'
						className='calendar-icon'
					/>
				}
			/>
			<span className='filter-by-date__label'>по</span>
			<DatePicker
				value={dateTo}
				onChange={handleToChange}
				format='YYYY-MM-DD'
				className='filter-by-date__input'
				placeholder=''
				suffixIcon={
					<img
						src='/coolicon.svg'
						alt=''
						aria-hidden='true'
						className='calendar-icon'
					/>
				}
			/>
		</div>
	)
}
