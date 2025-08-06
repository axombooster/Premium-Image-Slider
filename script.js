document.addEventListener('DOMContentLoaded', function() {
            const slider = document.getElementById('slider');
            const background = document.getElementById('background');
            const thumbnailsContainer = document.getElementById('thumbnails');
            
            const slidesData = [
                {
                    image: 'Assets/Mountain Landscape.webp',
                    thumbnail: 'Assets/Mountain Landscape.webp',
                    title: 'Mountain Landscape',
                    description: 'Breathtaking view of mountain ranges at sunrise'
                },
                {
                    image: 'Assets/Tropical Beach.webp',
                    thumbnail: 'Assets/Tropical Beach.webp',
                    title: 'Tropical Beach',
                    description: 'Crystal clear waters and white sandy beaches'
                },
                {
                    image: 'Assets/Enchanted Forest.webp',
                    thumbnail: 'Assets/Enchanted Forest.webp',
                    title: 'Enchanted Forest',
                    description: 'Sunlight filtering through ancient trees'
                },
                {
                    image: 'Assets/Kingfisher Dart.png',
                    thumbnail: 'Assets/Kingfisher Dart.png',
                    title: 'Kingfisher Dart',
                    description: 'A colorful bird known for its sharp dive and vibrant feathers.'
                },
                {
                    image: 'Assets/Desert Dunes.png',
                    thumbnail: 'Assets/Desert Dunes.png',
                    title: 'Desert Dunes',
                    description: 'Golden sand stretching to the horizon'
                }
            ];
            
            let currentSlide = 0;
            let slides = [];
            let thumbnails = [];
            let autoSlideInterval;
            let isAnimating = false;
            
            function createSlides() {
                slidesData.forEach((slideData, index) => {
                    const slide = document.createElement('div');
                    slide.className = 'slide';
                    if (index === 0) slide.classList.add('active');
                    
                    slide.innerHTML = 
                        '<img src="' + slideData.image + '" alt="' + slideData.title + '">' +
                        '<div class="slide-content">' +
                            '<h2 class="slide-title">' + slideData.title + '</h2>' +
                            '<p class="slide-description">' + slideData.description + '</p>' +
                        '</div>';
                    
                    slider.appendChild(slide);
                    slides.push(slide);
                    
                    const thumbnail = document.createElement('div');
                    thumbnail.className = 'thumbnail';
                    if (index === 0) thumbnail.classList.add('active');
                    
                    thumbnail.innerHTML = '<img src="' + slideData.thumbnail + '" alt="' + slideData.title + '">';
                    thumbnail.addEventListener('click', () => {
                        if (!isAnimating && index !== currentSlide) {
                            goToSlide(index);
                        }
                    });
                    
                    thumbnailsContainer.appendChild(thumbnail);
                    thumbnails.push(thumbnail);
                });
                
                background.style.backgroundImage = "url('" + slidesData[0].image + "')";
            }
            
            function goToSlide(index) {
                if (isAnimating) return;
                
                isAnimating = true;
                
                if (index >= slides.length) {
                    index = 0;
                } else if (index < 0) {
                    index = slides.length - 1;
                }
                
                slides[currentSlide].classList.remove('active');
                thumbnails[currentSlide].classList.remove('active');
                
                currentSlide = index;
                
                slides[currentSlide].classList.add('active');
                thumbnails[currentSlide].classList.add('active');
                
                background.style.backgroundImage = "url('" + slidesData[currentSlide].image + "')";
                
                thumbnails[currentSlide].scrollIntoView({
                    behavior: 'smooth',
                    block: 'nearest',
                    inline: 'center'
                });
                
                resetAutoSlide();
                
                setTimeout(() => {
                    isAnimating = false;
                }, 1000);
            }
            
            function nextSlide() {
                goToSlide(currentSlide + 1);
            }
            
            function prevSlide() {
                goToSlide(currentSlide - 1);
            }
            
            function startAutoSlide() {
                autoSlideInterval = setInterval(nextSlide, 3000);
            }
            
            function resetAutoSlide() {
                clearInterval(autoSlideInterval);
                startAutoSlide();
            }
            
            function handleKeyDown(e) {
                if (e.key === 'ArrowRight') {
                    nextSlide();
                } else if (e.key === 'ArrowLeft') {
                    prevSlide();
                }
            }
            
            function init() {
                createSlides();
                startAutoSlide();
                document.addEventListener('keydown', handleKeyDown);
            }
            
            init();
        });