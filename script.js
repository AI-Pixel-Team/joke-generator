async function getJoke() {
    const jokeElement = document.getElementById('joke');
    const authorElement = document.getElementById('author');
    const loadingElement = document.getElementById('loading');
    loadingElement.style.display = 'block';
    jokeElement.style.opacity = '0.5';
    try {
        const response = await fetch('https://v2.jokeapi.dev/joke/Any');
        const data = await response.json();
        if (data.type === 'single') {
            jokeElement.textContent = data.joke;
            authorElement.textContent = '';
        } else {
            jokeElement.textContent = data.setup + ' ' + data.delivery;
            authorElement.textContent = '';
        }
    } catch (error) {
        jokeElement.textContent = 'Failed to load joke. Please try again!';
        authorElement.textContent = '';
        console.error('Error:', error);
    } finally {
        loadingElement.style.display = 'none';
        jokeElement.style.opacity = '1';
    }
}

window.addEventListener('load', getJoke);