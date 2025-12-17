import React, { useState, useEffect } from 'react';

const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&';

const DecodeText = ({ text, style }) => {
    const [displayText, setDisplayText] = useState('');

    useEffect(() => {
        let iteration = 0;
        const interval = setInterval(() => {
            setDisplayText(text
                .split('')
                .map((letter, index) => {
                    if (index < iteration) {
                        return text[index];
                    }
                    return characters[Math.floor(Math.random() * characters.length)];
                })
                .join('')
            );

            if (iteration >= text.length) {
                clearInterval(interval);
            }

            iteration += 1 / 3;
        }, 30);

        return () => clearInterval(interval);
    }, [text]);

    return <span style={style}>{displayText}</span>;
};

export default DecodeText;
