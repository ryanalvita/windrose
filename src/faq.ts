// Plain-text FAQ used for FAQPage JSON-LD. Keep in sync with src/components/FAQ.astro.
export const FAQ_ITEMS = [
  {
    q: "What is a Wind Rose?",
    a: "A wind rose is a circular diagram that shows the distribution of wind direction and wind speed at a particular location over a specific period of time. Each spoke represents a compass direction, and the length of each spoke indicates the frequency or magnitude of wind from that direction. Different colors typically represent different wind speed ranges.",
  },
  {
    q: "Why use wind rose charts?",
    a: "Wind rose charts help professionals and researchers quickly identify dominant wind directions and typical wind speeds, which is essential for applications ranging from weather forecasting to wind farm planning.",
  },
  {
    q: "What data format do I need?",
    a: "A CSV file with a column for wind direction (degrees, 0-360) and a column for wind speed. Other columns are ignored. You can download a CSV template from the tool.",
  },
  {
    q: "What direction convention does this tool use?",
    a: "Meteorological convention: the direction value is where the wind comes from. For example, 90 degrees means the wind comes from the east. You can switch to 'To' mode in the settings if your data uses the opposite convention.",
  },
  {
    q: "What compass point options are available?",
    a: "You can choose 4 directions (N, E, S, W), 8 directions, or 16 directions. More directions give a more granular wind rose, while fewer directions give a cleaner chart for small datasets.",
  },
  {
    q: "Can I customize the color scheme?",
    a: "Yes. You can choose from several color scales: Plotly, D3, G10, T10, and Alphabet.",
  },
  {
    q: "Is the wind rose generator free to use?",
    a: "Yes. The tool is free and open source and runs entirely in your browser, so your data is never uploaded to any server. You can download the chart as a PNG image.",
  },
  {
    q: "Can I use this on mobile?",
    a: "Yes. The tool is responsive and works on desktop and mobile, although a desktop or laptop is recommended for larger CSV files.",
  },
];
