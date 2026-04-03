import { useState } from "react";

function JokerEx() {
    const [unreadMessages, setUnreadMessages] = useState([])



    return (
        <div >
            {unreadMessages.length > 0 && <h1>You have {unreadMessages.length} unread messages!</h1>}
            
            {unreadMessages.length === 0 && <p>You have no unread messages</p>}
        </div>
    )
}
export default JokerEx;