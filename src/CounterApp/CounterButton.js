
import userEvent from '@testing-library/user-event'
import './Counter.css'
import { useState } from 'react'
import PropTypes from 'prop-types';



export default function CounterButton({by , increamentMethod, decreamentMethod})
{

    
    return (
        <div className="CounterBtn">
            <div>
                <button className="counterButton" onClick={() => increamentMethod(by)}>+{by}</button>
                <button className="counterButton" onClick={() => decreamentMethod(by)}>-{by}</button>
            </div>
        </div>
    )
}

CounterButton.propTypes = {
    by: PropTypes.number.isRequired,
    increamentMethod: PropTypes.func.isRequired,
    decreamentMethod: PropTypes.func.isRequired
}