import React, { useEffect, useState } from "react";

function MessageBoard(props) {
    const MessageReceived = ({ from, text }) => {
        return (
            <div>
                <b>{from}</b>: {text}
            </div>
        );
    };

    return (
        <>
            <h2>Messages:</h2>
            {props.messagesReceived
                .map(message => (
                    <MessageReceived
                        key={message.id}
                        from={message.from}
                        text={message.text}
                    />
                ))}
        </>
    );
}

export default MessageBoard;
