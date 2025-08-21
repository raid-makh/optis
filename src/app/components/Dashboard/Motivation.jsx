import { useState, useEffect } from 'react';
import './Motivations.css';
async function fetchMotivationalQuote() {
  try {
    const response = await fetch('https://api.quotable.io/random?tags=motivational');
    const data = await response.json();

    if (response.ok) {
      const content = data.content;
      const author = data.author;
      return { content, author };
    } else {
      throw new Error(`Failed to fetch quote. Status: ${response.status}`);
    }
  } catch (error) {
    throw new Error('Error fetching quote:', error.message);
  }
}

export default function Motivation() {
  const [quote, setQuote] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const quoteData = await fetchMotivationalQuote();
        setQuote(quoteData);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);


  useEffect(() => {
    const quoteRev = document.querySelector('.quote');
    const timeoutId = setTimeout(() => {
      setQuote(null);
      quoteRev.style.display = 'none';
    }, 5000);

    return () => clearTimeout(timeoutId);
  }, [quote]);


  return (
    <div className="w-full h-[100vh] quote bg-white fixed top-0 left-0 flex items-center justify-center flex-col text-center gap-4 z-[999999]">
      {loading && <p>Loading...</p>}
      {error && <p>Error: {error}</p>}
      {quote && (
        <>
          <span className="text-4xl font-poppins font-bold max-w-[60%]">
            {'\'' + quote.content + '\''}
          </span>
          <span className="text-lg font-poppins font-medium ml-4 block">
            {'_' + quote.author + '_'}
          </span>
        </>
      )}
    </div>
  );
}
