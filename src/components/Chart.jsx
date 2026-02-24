import { Chart } from "react-charts";

const ChartMetrix = ({metrics}) => {
  const chartData = [
    {
      data: metrics.map((sales) => ({
        primary: sales.name,
        secondary: sales.sum,
      })),
    },
  ];

  const primaryAxis = {
    getValue: (d) => d.primary,
    scaleType: "band",
    padding: 0.2,
    position: "bottom",
  };

  const secondaryAxes = [
    {
      getValue: (d) => d.secondary,
      scaleType: "linear",
      min: 0,
      max: y_max(),
      padding: {
        top: 20,
        bottom: 40,
      },
    },
  ];

  function y_max() {
    if (metrics.length > 0) {
      const maxSum = Math.max(...metrics.map((m) => m.sum));
      return maxSum + 2000;
    }
    return 5000;
  }

  return (
    <div style={{ flex: 1 }}>
      <Chart
        options={{
          data: chartData,
          primaryAxis,
          secondaryAxes,
          type: "bar",
          defaultColors: ["#58d675"],
          tooltip: {
            show: false,
          },
        }}
      />
    </div>
  );
};

export default ChartMetrix;
