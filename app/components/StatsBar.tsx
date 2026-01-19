// interface StatsBarProps {
//   stat: {
//     stat: {
//       name: string;
//     };
//     base_stat: number;
//   };
// }

// function StatsBar({ stat }) {
//   return (
//     <div>
//       <span>{stat.stat.name}</span>
//       <div style={{ width: `${stat.base_stat}px` }} />
//     </div>
//   );
// }

// export default StatsBar;

interface StatData {
  name: string;
  value: number;
}

function StatsBar({ stat }: { stat: StatData }) {
  return (
    <div>
      {stat.name}: {stat.value}
    </div>
  );
}

export default StatsBar;