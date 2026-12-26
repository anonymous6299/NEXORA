// imports
import DATA from "../../data"

// component
const Contact = () => {


  return (
    <div className="my-16 flex justify-between items-start px-40">

      {/* left section  */}
      <div className="w-140">
        {/* text */}
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-gray-400 mb-4 font-semibold">get in touch</p>
          <p className="font-display text-6xl font-semibold leading-tight mb-6">Questions, feedback or ideas?</p>
          <p className="text-lg w-120 text-gray-500 font-light text-justify">Have a question about NEXORA, want to share feedback or interested in discussing the platform? I'd be happy to hear from you.</p>
        </div>

        {/* separator */}
        <hr className="mt-14" />

        {/* table */}
        <table className="w-full">
          <tbody>
            {
              DATA.T_Data.map((ele, pos) => {
                return <tr key={pos} className="border-b border-gray-200">
                  <td className="text-xs text-gray-400 uppercase tracking-wider w-40 py-4 align-middle">{Object.keys(ele)}</td>
                  <td className="py-4 text-sm to-gray-800">{ele[Object.keys(ele)]}</td>
                </tr>
              })
            }
          </tbody>
        </table>
      </div>

      {/* middle sep */}
      <div className="h-160 border-l border-gray-200 ml-20 mr-10"></div>

      {/* right section */}
      <div>
        {/* text */}
        <p className="text-xs uppercase tracking-[0.2em] text-gray-400 mb-4 font-semibold">direct contact</p>
        <p className="font-display text-3xl font-semibold leading-tight mb-6">Connect with the project.</p>
        <p className="text-sm text-gray-500 leading-relaxed mb-8 w-116">For general enquiries, techniacl discussions or feedback, use the direct channels below.</p>

        <hr />

        {/* data */}
        {
          DATA.C_Data.map((ele, pos) => {
            return <div className="border-b border-gray-200 py-6" key={pos}>
              <p className="text-xs uppercase tracking-[0.2em] text-gray-400 mb-2">{Object.keys(ele)[0]}</p>
              <p className="text-base font-medium text-gray-900">{ele[Object.keys(ele)[0]]}</p>
              <p className="text-xs text-gray-400 mt-2">{ele.description}</p>
            </div>
          })
        }
      </div>
    </div>
  )
}

export default Contact