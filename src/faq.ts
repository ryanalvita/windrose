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
    a: "A comma-separated CSV with wind direction in degrees (0-360) in the first column and wind speed in m/s in the second column. You can download a CSV template from the tool.",
  },
  {
    q: "What direction convention does this tool use?",
    a: "By default the tool plots each direction value as given. Standard weather-station data (the direction the wind comes from, 0 degrees = north, clockwise) gives the conventional wind rose with no changes. If your data records the direction the wind is heading, choose From in the Direction dropdown to rotate every value by 180 degrees.",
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
