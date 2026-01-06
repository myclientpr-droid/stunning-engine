

const Subscribers = ({email, date, id, deleteEmail}) => {
  const emailDate = new Date(date).toDateString();
  return (
    <tr className='bg-white border-b text-left'>
      <th scope='row' className='px-3 py-2 font-medium text-gray-900 whitespace-nowrap'>
        {email ? email : "no email"}
      </th>
      <td className='px-3 py-2 hidden sm:block text-center'>{emailDate}</td>
      <td onClick={()=>deleteEmail(id)}className='px-3 py-2 cursor-pointer text-center'>X</td>
    </tr>
    )
}


export default Subscribers;