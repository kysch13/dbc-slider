const elem = (function() {
    const slider = document.getElementById('dbc-slider');
    const sliderDots = document.getElementById('dbc-slider-dots');
    return {slider, sliderDots}
})();

// placeholder function for testing
function getImgs() {
    const images = ['./imgs/BannerImageresized.jpg', './imgs/Dunwich-Dutton-Baptist-Church.jpg', './imgs/Dutton_ON.JPG', './imgs/BannerImageresized.jpg', './imgs/Dunwich-Dutton-Baptist-Church.jpg', './imgs/Dutton_ON.JPG'];
    return images;
}


const hpSlider = {
    currentSlide: 0,
    slides: [],
    dots: [],
    slideTime: 6000,
    _timer: '',
    buildSlide: function(img, index) {
        const slide = document.createElement('div');
        slide.classList.add('slide');
        slide.dataset.slideIndex = index;
        slide.style.backgroundImage = `url('${img}')`;
        return slide;
    },
    buildDot: function(index) {
        const dot = document.createElement('button');
        dot.classList.add('dot');
        dot.dataset.dotIndex = index;
        return dot;
    },
    populateSlider: function() {
        const imageURLs = getImgs();
        for (let i=0; i<imageURLs.length; i++) {
            // Build and add slide to array
            const slide = this.buildSlide(imageURLs[i], i);
            this.slides.push(slide);
            // Build and add dot to array
            const dot = this.buildDot(i);
            this.dots.push(dot);
        }
        this.slides.forEach(slide => {
            elem.slider.appendChild(slide);
        })
        this.dots.forEach(dot => {
            elem.sliderDots.appendChild(dot);
        })
        this.setActiveSlide(0);
    },
    setActiveSlide: function(slideIndex) {
        this.currentSlide = Number(slideIndex);
        for (let i=0; i<this.slides.length; i++) {
            if (i == this.currentSlide) {
                this.slides[i].classList.add('active');
                this.dots[i].classList.add('active');
            } else {
                this.slides[i].classList.remove('active');
                this.dots[i].classList.remove('active');
            }
        }
    },
    prev: function() {
        if (this.currentSlide > 0) {
            this.currentSlide--;
        } else {
            this.currentSlide = this.slides.length-1;
        }
        this.setActiveSlide(this.currentSlide);
    },
    next: function() {
        if (this.currentSlide < (this.slides.length-1)) {
            this.currentSlide++;
        } else {
            this.currentSlide = 0;
        }
        this.setActiveSlide(this.currentSlide);

    },
    autoSlider: function() {
        clearInterval(this._timer);
        this._timer = setInterval(() => {
            hpSlider.next();
        }, this.slideTime);
    }
}

hpSlider.populateSlider();
hpSlider.autoSlider();

elem.sliderDots.addEventListener('click', (event) => {
    if (event.target.dataset.dotIndex){
        const indexNum = Number(event.target.dataset.dotIndex);
        hpSlider.setActiveSlide(indexNum);
        // Resets timer for slides
        hpSlider.autoSlider();
    }
})

