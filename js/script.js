// Movie trailer data with accurate YouTube trailer links
const movieTrailers = {
  'Daredevil': {
    video: 'https://www.youtube.com/embed/WcRvjIBOlpw?autoplay=1',
    title: 'Daredevil',
    genre: 'Action, Superhero',
    year: '2003',
    rating: 'IMDb ★ 5.3/10',
    description: 'A blind lawyer by day, vigilante by night. Matt Murdock fights the crime of New York as Daredevil.'
  },
  'Avatar': {
    video: 'https://www.youtube.com/embed/CM79GTEm2ps?autoplay=1',
    title: 'Avatar',
    genre: 'Sci-Fi, Adventure',
    year: '2009',
    rating: 'IMDb ★ 7.9/10',
    description: 'A paraplegic Marine dispatched to the moon Pandora on a unique mission becomes torn between following orders and protecting an alien civilization.'
  },
  'Spider-Man': {
    video: 'https://www.youtube.com/embed/nwyO5Ue6JUQ?autoplay=1',
    title: 'Spider-Man',
    genre: 'Action, Superhero',
    year: '2002',
    rating: 'IMDb ★ 7.4/10',
    description: 'After being bitten by a genetically altered spider, Peter Parker gains spider-like powers that he must use to fight crime.'
  },
  'The Witcher': {
    video: 'https://www.youtube.com/embed/Xo4T56l74Mk?autoplay=1',
    title: 'The Witcher',
    genre: 'Fantasy, Adventure',
    year: '2019',
    rating: 'IMDb ★ 8.2/10',
    description: 'Geralt of Rivia, a mutated monster-hunter for hire, journeys toward his destiny in a turbulent world.'
  },
  'Bloody': {
    video: 'https://www.youtube.com/embed/spQDOswCwwg?autoplay=1',
    title: 'Bloody Daddy',
    genre: 'Action, Crime',
    year: '2023',
    rating: 'IMDb ★ 6.8/10',
    description: 'An action-packed thriller following a father who will do anything to protect his family from dangerous criminals.'
  },
  'Aquaman': {
    video: 'https://www.youtube.com/embed/6mQDS7Q7pys?autoplay=1',
    title: 'Aquaman',
    genre: 'Action, Superhero',
    year: '2018',
    rating: 'IMDb ★ 6.8/10',
    description: 'Arthur Curry learns that he is the heir to the underwater kingdom of Atlantis, and must step forward to lead his people.'
  },
  'Game of Thrones': {
    video: 'https://www.youtube.com/embed/KPLWWIOCOOQ?autoplay=1',
    title: 'Game of Thrones',
    genre: 'Fantasy, Drama',
    year: '2011',
    rating: 'IMDb ★ 9.2/10',
    description: 'Nine noble families fight for control over the lands of Westeros, while an ancient enemy returns after being dormant for millennia.'
  },
  'Black Panther': {
    video: 'https://www.youtube.com/embed/xjDjIWPwcPU?autoplay=1',
    title: 'Black Panther',
    genre: 'Action, Superhero',
    year: '2018',
    rating: 'IMDb ★ 7.3/10',
    description: 'T\'Challa, heir to the hidden but advanced kingdom of Wakanda, must step forward to lead his people into a new future.'
  },
  'Moon Knight': {
    video: 'https://www.youtube.com/embed/x7Krla_UxRg?autoplay=1',
    title: 'Moon Knight',
    genre: 'Action, Superhero',
    year: '2022',
    rating: 'IMDb ★ 7.3/10',
    description: 'Steven Grant discovers he has dissociative identity disorder and shares a body with mercenary Marc Spector.'
  }
};

// Function to open video modal
function openVideo(movieTitle) {
  const modal = document.getElementById('videoModal');
  const iframe = document.getElementById('movieVideo');
  const title = document.getElementById('videoTitle');
  const genre = document.getElementById('videoGenre');
  const year = document.getElementById('videoYear');
  const rating = document.getElementById('videoRating');
  const description = document.getElementById('videoDescription');
  
  const movieData = movieTrailers[movieTitle];
  
  if (movieData) {
    iframe.src = movieData.video;
    title.textContent = movieData.title;
    genre.textContent = movieData.genre;
    year.textContent = movieData.year;
    rating.textContent = movieData.rating;
    description.textContent = movieData.description;
    
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
  }
}

// Function to close video modal
function closeVideo() {
  const modal = document.getElementById('videoModal');
  const iframe = document.getElementById('movieVideo');
  
  modal.style.display = 'none';
  iframe.src = ''; // Stop the video by clearing src
  document.body.style.overflow = 'auto'; // Restore scrolling
}

// Close modal when clicking outside or pressing Escape
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') {
    closeVideo();
  }
});

// Add click events to all watch now buttons (except John Wick main cover)
document.addEventListener('DOMContentLoaded', function() {
  const watchButtons = document.querySelectorAll('.watch-now-btn');
  watchButtons.forEach((button, index) => {
    const movieTitles = ['Daredevil', 'Avatar', 'Spider-Man', 'The Witcher', 'Bloody', 'John Wick', 'Aquaman', 'Game of Thrones', 'Black Panther', 'Moon Knight'];
    const movieTitle = movieTitles[index];
    
    // Skip John Wick (index 5) - make it non-clickable as requested
    if (index === 5) {
      button.style.display = 'none'; // Hide the play button for John Wick
      return;
    }
    
    // Only add event listener if movie has trailer data
    if (movieTitle && movieTrailers[movieTitle]) {
      button.addEventListener('click', function(e) {
        e.preventDefault();
        openVideo(movieTitle);
      });
    }
  });
});