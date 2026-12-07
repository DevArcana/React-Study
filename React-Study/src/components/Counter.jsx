import { useState } from "react";

export default function Counter() {
    const [count, setCount] = useState(0);
    const [inputValue, setInputValue] = useState(0);
    const [num, setNum] = useState(""); 

    const handleAdd = () => {
        if (num === "" || Number(num) === 0) {   
            alert("빈값이나 0은 입력하지마라");
            return;
        }

        setInputValue(inputValue + Number(num));
        
        setNum(""); 
    };

    return (
        <div>
            <p>숫자 : {count} </p>
            <p>더한 숫자 : {inputValue} </p>
            
            <input 
                type="number" 
                value={num} 
                onChange={(e) => setNum(e.target.value)} 
                placeholder="더할 숫자 입력"
            />
            
            <button onClick={() => setCount(count + 1)}>+1</button>
            <button onClick={() => setCount(count - 1)}>-1</button>
            <button onClick={() => setCount(count * 2)}>X2</button>
            <button onClick={() => setCount(0)}>초기화</button>
            
            <button onClick={handleAdd}>더하기</button>
        </div>
    );
}
