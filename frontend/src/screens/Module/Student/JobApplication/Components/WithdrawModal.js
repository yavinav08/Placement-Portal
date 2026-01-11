export const WithdrawModal = ({ jobData, value, loading, setOpenModal, handleWithdraw }) => {
    return (
        <div className="mt-10 flex flex-col justify-between h-24 w-[480px]">
            <div>
                Are you sure you want to withdraw your application?
            </div>
            <div className="flex justify-end">
                <button className="border border-black rounded-sm p-2 px-5 hover:bg-black hover:text-white" onClick={() => setOpenModal(false)}> Don't withdraw </button>
                {loading ?
                    <button className="ml-2 border border-blue-600 rounded-sm bg-blue-600 hover:bg-blue-700 text-white p-2 px-5">Loading...</button>
                    :
                    <button className="ml-2 border border-blue-600 rounded-sm bg-blue-600 hover:bg-blue-700 text-white p-2 px-5" onClick={event => handleWithdraw(value.row._id)}> Withdraw </button>}
            </div>
        </div>
    )
}