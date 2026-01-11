import { useLocation } from 'react-router-dom'
export const JobDetailHome = () => {
    const location = useLocation()
    const job = location.state;
    const data = [
        {
            name: "Designation",
            value: "SDE-1 Backend"
        },
        {
            name: "Description",
            value: "SDE-1 Backend"
        },
        {
            name: "Profile Name",
            value: "SDE-1 Backend"
        },
        {
            name: "Approval Status",
            value: "SDE-1 Backend"
        },
        {
            name: "Opening Date",
            value: "SDE-1 Backend"
        },
        {
            name: "Expected Number of Recruitements from IIT Guwahati",
            value: "SDE-1 Backend"
        },
        {
            name: "Closing Date",
            value: "SDE-1 Backend"
        }
    ];
    return (
        <div className="flex flex-wrap p-3 mt-2">
            {data.map((item, index) =>
                <div className='w-2/5 py-4'>
                    <div className="text-sm font-normal leading-5 text-[#353B47]">{item.name}</div>
                    <div className="text-base font-normal leading-5 text-[#1E2532]">{item.value}</div>
                </div>
            )}
        </div>
    );
}