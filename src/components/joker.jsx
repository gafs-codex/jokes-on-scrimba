import { useState } from "react";

function JokerEx() {
    const [unreadMessages, setUnreadMessages] = useState(["a", "b"])
    


    return (
        <div >
            { unreadMessages.length>0 && <h1>You have {unreadMessages.length} unread messages!</h1>}
        </div>
    )
}
export default JokerEx;