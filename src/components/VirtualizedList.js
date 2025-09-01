import { useCallback, useEffect, useRef, useState } from 'react'

const VirtualizedList = ({
	items,
	itemHeight = 60,
	containerHeight = 600,
	renderItem,
	className = '',
}) => {
	const [scrollTop, setScrollTop] = useState(0)
	const [containerWidth, setContainerWidth] = useState(0)
	const containerRef = useRef(null)

	const visibleStart = Math.floor(scrollTop / itemHeight)
	const visibleEnd = Math.min(
		visibleStart + Math.ceil(containerHeight / itemHeight) + 1,
		items.length
	)

	const visibleItems = items.slice(visibleStart, visibleEnd)

	const totalHeight = items.length * itemHeight

	const handleScroll = useCallback(e => {
		setScrollTop(e.target.scrollTop)
	}, [])

	useEffect(() => {
		const updateWidth = () => {
			if (containerRef.current) {
				setContainerWidth(containerRef.current.offsetWidth)
			}
		}

		updateWidth()
		window.addEventListener('resize', updateWidth)
		return () => window.removeEventListener('resize', updateWidth)
	}, [])

	return (
		<div
			ref={containerRef}
			className={`virtualized-list ${className}`}
			style={{
				height: containerHeight,
				overflow: 'auto',
				position: 'relative',
			}}
			onScroll={handleScroll}
		>
			<div style={{ height: totalHeight, position: 'relative' }}>
				<div
					style={{
						position: 'absolute',
						top: visibleStart * itemHeight,
						left: 0,
						right: 0,
					}}
				>
					{visibleItems.map((item, index) => (
						<div
							key={item.id}
							style={{
								height: itemHeight,
								display: 'flex',
								alignItems: 'center',
								padding: '0 16px',
								borderBottom: '1px solid #eee',
							}}
						>
							{renderItem(item, visibleStart + index)}
						</div>
					))}
				</div>
			</div>
		</div>
	)
}

export default VirtualizedList
