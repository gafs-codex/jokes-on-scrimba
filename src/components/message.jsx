import { useState } from "react";
function Message() {
    const [messages, setMessages] = useState(["a", "b", "c", "d"])

    // METHOD ONE USING FUNCTION
    // i created a function a render conditional statements in it 
    // then put it in the div
    function showMessage() {
        return messages.length === 0 ? <h1>You are all caught up!</h1> :
            messages.length === 1 ? <h1>You have 1 unread message</h1> :
                messages.length > 1 ? <h1>You have {messages.length} unread messages</h1>
                    : null
    }

    return (
        <div>
            {/* {showMessage()} */}

            {/* This method is using the ampersand(&&) */}
            {messages.length === 0 && <h1>You are all caught up!</h1>}
            {messages.length === 1 && <h1>You have 1 unread message</h1>}
            {messages.length > 1 && <h1>You have {messages.length} unread message</h1>}
        </div>
    )
}
export default Message;