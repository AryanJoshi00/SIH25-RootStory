import Badge from "./ui/Badge";

const LabTable = ({ certificates }) => (
  <table className="w-full text-left text-base sm:text-lg">
    <thead>
      <tr className="border-b border-soil-400 text-soil-600">
        <th scope="col" className="py-2 pr-2 sm:pr-3 font-normal">Test</th>
        <th scope="col" className="py-2 pr-2 sm:pr-3 font-normal">Found</th>
        <th scope="col" className="py-2 pr-2 sm:pr-3 font-normal">Limit</th>
        <th scope="col" className="py-2 font-normal">Result</th>
      </tr>
    </thead>
    <tbody>
      {certificates.map(({ type, value, limit, status }) => (
        <tr key={type} className="border-b border-soil-200 align-top">
          <th scope="row" className="py-2.5 pr-2 sm:pr-3 font-semibold">{type}</th>
          <td className="py-2.5 pr-2 sm:pr-3">{value === "ND" ? "None" : value}</td>
          <td className="py-2.5 pr-2 sm:pr-3">{limit}</td>
          <td className="py-2.5">
            <Badge status={status[0] + status.slice(1).toLowerCase()} />
          </td>
        </tr>
      ))}
    </tbody>
  </table>
);

export default LabTable;
