document.addEventListener('DOMContentLoaded', () => {
    const talksList = document.getElementById('talks-list');
    const categorySearchInput = document.getElementById('category-search');
    const searchButton = document.getElementById('search-button');
    const clearSearchButton = document.getElementById('clear-search');

    const fetchTalks = async (category = '') => {
        let url = '/api/talks';
        if (category) {
            url += `?category=${encodeURIComponent(category)}`;
        }
        try {
            const response = await fetch(url);
            const talks = await response.json();
            renderTalks(talks);
        } catch (error) {
            console.error('Error fetching talks:', error);
            talksList.innerHTML = '<p>Error loading talks. Please try again later.</p>';
        }
    };

    const renderTalks = (talks) => {
        talksList.innerHTML = '';
        if (talks.length === 0) {
            talksList.innerHTML = '<p>No talks found for this category.</p>';
            return;
        }

        talks.forEach(talk => {
            const talkCard = document.createElement('div');
            talkCard.classList.add('talk-card');

            if (talk.id === 'lunch') {
                talkCard.classList.add('lunch-break');
                talkCard.innerHTML = `
                    <h3>${talk.title}</h3>
                    <p>${talk.startTime} - ${talk.endTime}</p>
                    <p>${talk.description}</p>
                `;
            } else {
                talkCard.innerHTML = `
                    <h3>${talk.title}</h3>
                    <p class="time">${talk.startTime} - ${talk.endTime}</p>
                    <p class="speakers">Speakers: <span>${talk.speakers.join(', ')}</span></p>
                    <p class="category">Category: ${talk.category.map(cat => `<span>${cat}</span>`).join('')}</p>
                    <p class="description">${talk.description}</p>
                `;
            }
            talksList.appendChild(talkCard);
        });
    };

    searchButton.addEventListener('click', () => {
        const category = categorySearchInput.value.trim();
        fetchTalks(category);
    });

    clearSearchButton.addEventListener('click', () => {
        categorySearchInput.value = '';
        fetchTalks();
    });

    // Initial load of all talks
    fetchTalks();
});
