import {
	Chart as ChartJS,
	CategoryScale,
	LinearScale,
	BarElement,
	PointElement,
	LineElement,
	Title,
	Tooltip,
	Legend,
	ArcElement,
} from 'chart.js';
import { Bar, Line, Pie } from 'react-chartjs-2';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';


ChartJS.register(
	CategoryScale,
	LinearScale,
	BarElement,
	PointElement,
	LineElement,
	Title,
	Tooltip,
	Legend,
	ArcElement
);

interface DataVisualizationProps {
	data: any[];
}

export default function DataVisualization({ data }: DataVisualizationProps) {
	const { t } = useTranslation();
	// Add dark mode detection
	const isDarkMode = document.documentElement.classList.contains('dark');

	// Update chart theme based on dark mode
	useEffect(() => {
		ChartJS.defaults.color = isDarkMode ? '#9ca3af' : '#374151';
		ChartJS.defaults.borderColor = isDarkMode ? '#374151' : '#e5e7eb';
	}, [isDarkMode]);

	// Basic validation
	if (!data?.length || !Array.isArray(data))
		return (
			<div className='text-red-500 dark:text-red-400 p-4 bg-red-50 dark:bg-red-900/20 rounded'>
				{t('visualization.errors.noData')}
			</div>
		);

	try {
		const fields = Object.keys(data[0] || {});
		if (!fields.length) return null;

		// Improved type detection and cleaning
		const fieldTypes = fields.reduce((acc, field) => {
			const values = data.map((item) => item[field]).filter((v) => v != null);
			const isNumeric = values.every(
				(v) => !isNaN(Number(String(v).replace(/[,$]/g, '')))
			);
			const isDate = values.every((v) => !isNaN(Date.parse(String(v))));

			acc[field] = {
				isNumeric,
				isDate,
				isCategory: !isNumeric && !isDate,
			};
			return acc;
		}, {} as Record<string, { isNumeric: boolean; isDate: boolean; isCategory: boolean }>);

		const numericFields = fields.filter((field) => fieldTypes[field].isNumeric);
		const dateFields = fields.filter((field) => fieldTypes[field].isDate);
		const categoryFields = fields.filter(
			(field) => fieldTypes[field].isCategory
		);

		// Fall back to first field if no proper category field found
		const categoryField = categoryFields[0] || dateFields[0] || fields[0];

		// Clean and prepare labels
		const labels = data.map((item) => {
			const value = item[categoryField];
			if (!value) return 'N/A';
			if (fieldTypes[categoryField].isDate) {
				return new Date(value).toLocaleDateString();
			}
			return String(value);
		});

		const options = {
			responsive: true,
			maintainAspectRatio: false,
			plugins: {
				legend: {
					position: 'top' as const,
					labels: {
						color: isDarkMode ? '#9ca3af' : '#374151',
						font: {
							size: 12,
						},
					},
				},
				title: {
					display: true,
					text: t('visualization.analysis.title', {
						field: categoryField
							.replace(/_/g, ' ')
							.replace(/\b\w/g, (l) => l.toUpperCase())
					}),
					color: isDarkMode ? '#e5e7eb' : '#111827',
					font: {
						size: 16,
						weight: 'bold',
					},
				},
			},
			scales: {
				y: {
					beginAtZero: true,
					grid: {
						color: isDarkMode ? '#374151' : '#e5e7eb',
					},
					ticks: {
						color: isDarkMode ? '#9ca3af' : '#374151',
					},
				},
				x: {
					grid: {
						color: isDarkMode ? '#374151' : '#e5e7eb',
					},
					ticks: {
						color: isDarkMode ? '#9ca3af' : '#374151',
					},
				},
			},
		};

		// Enhanced chart type selection
		const shouldUsePie =
			data.length <= 10 &&
			numericFields.length === 1 &&
			!fieldTypes[categoryField].isDate;
		const shouldUseLine = data.length > 10 || fieldTypes[categoryField].isDate;

		// Update chart colors for dark mode
		const darkModeColors = {
			backgroundColor: [
				'rgba(239, 68, 68, 0.5)', // red-500
				'rgba(59, 130, 246, 0.5)', // blue-500
				'rgba(234, 179, 8, 0.5)', // yellow-500
				'rgba(34, 197, 94, 0.5)', // green-500
				'rgba(168, 85, 247, 0.5)', // purple-500
			],
			borderColor: [
				'rgba(239, 68, 68, 0.8)',
				'rgba(59, 130, 246, 0.8)',
				'rgba(234, 179, 8, 0.8)',
				'rgba(34, 197, 94, 0.8)',
				'rgba(168, 85, 247, 0.8)',
			],
		};

		const chartData = {
			labels,
			datasets: numericFields.map((field, index) => ({
				label: field
					.replace(/_/g, ' ')
					.replace(/\b\w/g, (l) => l.toUpperCase()),
				data: data.map((item) => {
					const value = item[field];
					if (value == null) return 0;
					return Number(String(value).replace(/[,$]/g, '')) || 0;
				}),
				backgroundColor: isDarkMode
					? darkModeColors.backgroundColor[index % 5]
					: [
						'rgba(255, 99, 132, 0.5)',
						'rgba(54, 162, 235, 0.5)',
						'rgba(255, 206, 86, 0.5)',
						'rgba(75, 192, 192, 0.5)',
						'rgba(153, 102, 255, 0.5)',
					][index % 5],
				borderColor: isDarkMode
					? darkModeColors.borderColor[index % 5]
					: [
						'rgba(255, 99, 132, 1)',
						'rgba(54, 162, 235, 1)',
						'rgba(255, 206, 86, 1)',
						'rgba(75, 192, 192, 1)',
						'rgba(153, 102, 255, 1)',
					][index % 5],
				borderWidth: 1,
			})),
		};

		return (
			<div className='h-[400px] mt-4'>
				{chartData.datasets.length === 0 ? (
					<div className='flex items-center justify-center h-full text-gray-500 dark:text-gray-400'>
						{t('visualization.messages.noNumericData')}
					</div>
				) : shouldUsePie ? (
					<Pie data={chartData} options={options} />
				) : shouldUseLine ? (
					<Line data={chartData} options={options} />
				) : (
					<Bar data={chartData} options={options} />
				)}
			</div>
		);
	} catch (error) {
		console.error('Visualization error:', error);
		return (
			<div className='text-red-500 dark:text-red-400 p-4 bg-red-50 dark:bg-red-900/20 rounded'>
				{t('visualization.errors.invalidFormat')}
			</div>
		);
	}
}
