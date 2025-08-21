import { useState } from 'react';
import axios from 'axios';
import Image from 'next/image';

export default function AiChat() {
  const [message, setMessage] = useState('');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const sendMessage = async () => {
    setLoading(true);
    setError(null);

    const options = {
      method: 'POST',
      url: 'https://open-ai21.p.rapidapi.com/conversationgpt35',
      headers: {
        'content-type': 'application/json',
        'X-RapidAPI-Key': 'e407999bdcmsh0d154e0a2841804p131234jsna3c0c316430d',
        'X-RapidAPI-Host': 'open-ai21.p.rapidapi.com',
      },
      data: {
        messages: [
          {
            role: 'user',
            content: { message },
          },
        ],
        web_access: false,
        system_prompt: '',
        temperature: 0.9,
        top_k: 5,
        top_p: 0.9,
        max_tokens: 256,
      },
    };

    try {
      const response = await axios.request(options);
      setResponse(response.data.result);
    } catch (error) {
      console.error(error);
      setError('Error fetching response. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center gap-4 justify-center flex-col absolute top-1/2 left-1/2 -translate-y-1/2 w-[80%] md:w-[400px] -translate-x-1/2 bg-black/10 p-4 rounded-2xl">
      <h1 className="text-3xl text-customGreen font-bold text-border-md-white">AI-Chat</h1>
      <h3 className="text-2xl text-white font-poppins font-normal">Ask Whatever You Want!</h3>
      <input
        type="text"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        className="w-full p-1 px-2 rounded-full border-2 border-customGreen outline-none font-poppins font-light tracking-wide bg-white/80"
      />
      <button
        onClick={sendMessage}
        className="overflow-hidden font-poppins font-normal bg-customGreen text-white py-1 px-4 rounded-full"
        disabled={loading}
      >
        {loading ? 'Sending...' : 'Send'}
        <Image src={'/send.png'} height={20} width={20} alt="" className="inline-block ml-2" />
      </button>
      {error && <p className="text-red-500 font-poppins font-normal text-sm">{error}</p>}
      <p className="w-full text-justify font-poppins font-normal text-sm max-h-[200px] overflow-y-auto text-white">{response}</p>
    </div>
  );
}
