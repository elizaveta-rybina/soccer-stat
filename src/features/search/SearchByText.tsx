import { Input } from 'antd'
import type { ChangeEvent } from 'react'

interface SearchByTextProps {
	value: string
	onChange: (value: string) => void
	placeholder?: string
}

export const SearchByText = ({
	value,
	onChange,
	placeholder = 'Search'
}: SearchByTextProps) => {
	const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
		onChange(event.target.value)
	}

	return (
		<Input
			size='large'
			className='search-by-text'
			placeholder={placeholder}
			value={value}
			onChange={handleInputChange}
			prefix={
				<img
					src='/search.svg'
					alt=''
					aria-hidden='true'
					className='search-by-text__icon'
				/>
			}
		/>
	)
}
