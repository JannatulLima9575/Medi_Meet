import React from "react";

const ConeChart = ({ data }) => {
  const safeData = data.filter(d => !isNaN(d.value) && d.value !== null);
  const maxValue = Math.max(...safeData.map((d) => d.value), 1);
  const step = 100;

  const yLabels = [];
  for (let i = maxValue; i >= 0; i -= step) {
    yLabels.push(i);
  }

  return (
    <div className="flex items-start gap-2 bg-white p-4 rounded-xl shadow mb-10 overflow-x-auto max-w-full mt-20">
      
      <div className="flex flex-col justify-between text-xs text-gray-500 text-right pr-2 h-[250px] border-r border-gray-300 min-w-[30px]">
        {yLabels.map((v, idx) => (
          <div key={idx} style={{ height: `${250 / yLabels.length}px` }}>
            {v}
          </div>
        ))}
      </div>

      
      <div className="flex items-end gap-6 overflow-x-auto">
        {safeData.map((item, index) => {
          const height = (item.value / maxValue) * 250;
          const conePath = `M 0 ${height} L 15 0 L 30 ${height} Z`;

          return (
            <div key={index} className="flex flex-col items-center">
              <svg width="30" height={250} viewBox={`0 0 30 250`}>
                <path
                  d={conePath}
                  fill={item.color || "#00bcd4"}
                  transform={`translate(0, ${250 - height})`}
                />
              </svg>
              <div className="text-xs text-center mt-1 w-[60px] break-words text-gray-700">
                <div className="font-semibold">{item.name}</div>
                <div className="text-[10px] text-gray-500">{item.value} Taka</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ConeChart;
