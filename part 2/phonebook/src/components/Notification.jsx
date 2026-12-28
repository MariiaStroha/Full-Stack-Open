import '../index.css'

const Notification = ({ message }) => {
    if (message === null)
        return

    return <p className='message'>{message}</p>
}

export default Notification