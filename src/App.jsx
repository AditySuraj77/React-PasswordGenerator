import { useState, useEffect, useRef, useCallback } from 'react';

import './App.css';

function App() {
  const [length, setlength] = useState(5);
  const [number, setnumber] = useState(false);
  const [character, setcharacter] = useState(false);
  const [password, setpassword] = useState('');
  const passwordRef = useRef(null);

  const passwordGenerator = useCallback(() => {
    let pass = '';
    let alpha = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';

    if (number) alpha += '0123456789';
    if (character) alpha += '!@#$%^&*()_+[]{';

    for (let i = 1; i <= length; i++) {
      let char = Math.floor(Math.random() * alpha.length + 1);
      pass += alpha.charAt(char);
    }

    setpassword(pass);
  }, [length, number, character, setpassword]);

  const copyclipboardPassword = useCallback(() => {
    passwordRef.current?.select();
    passwordRef.current?.setSelectionRange(0,999);
    window.navigator.clipboard.writeText(password);
  }, [password]);

  useEffect(() => {
    passwordGenerator();
  }, [length, number, character, passwordGenerator]);

  return (
    <>
      <div className="flex items-center justify-center min-h-screen bg-gray-900">
        <div className="bg-gray-800 text-white p-6 rounded-xl shadow-lg w-[350px]">
          <h2 className="text-center text-lg font-semibold mb-4">
            Password generator
          </h2>

          {/* Input + Copy */}
          <div className="flex mb-4">
            <input
              type="text"
              ref={passwordRef}
              readOnly
              value={password}
              placeholder="Password"
              className="flex-1 px-3 py-2 rounded-l-md bg-gray-200 text-black outline-none"
            />
            <button
              onClick={copyclipboardPassword}
              className="bg-blue-600 px-4 rounded-r-md hover:bg-blue-700"
            >
              copy
            </button>
          </div>

          {/* Slider */}
          <div className="mb-3">
            <input
              onChange={(e) => {
                setlength(e.target.value);
              }}
              value={length}
              type="range"
              min={6}
              max={100}
              className="w-full"
            />
            <p className="text-sm mt-1 text-orange-400">Length:{length}</p>
          </div>

          {/* Options */}
          <div className="flex items-center gap-4 text-sm mb-4">
            <label className="flex items-center gap-1">
              <input
                type="checkbox"
                checked={number}
                onChange={() => setnumber((prev) => !prev)}
              />
              Numbers
            </label>

            <label className="flex items-center gap-1">
              <input
                type="checkbox"
                checked={character}
                onChange={() => setcharacter((prev) => !prev)}
              />
              Characters
            </label>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
