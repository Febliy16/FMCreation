function initCarousel(){

    const sliders =
    document.querySelectorAll(
    ".option-slider"
    );

    sliders.forEach(slider=>{

        // Hindari init ganda
        if(slider.dataset.initialized)
        return;

        slider.dataset.initialized =
        "true";

        // Duplikat isi untuk infinite loop
        slider.innerHTML +=
        slider.innerHTML;

        let paused = false;

        let isDown = false;

        let startX = 0;

        let scrollLeft = 0;

        let resumeTimer;

        const isSelected =
        ()=> slider.dataset.selected
        === "true";

        function animate(){

            if(
                !paused &&
                !isSelected()
            ){

                slider.scrollLeft += 1;

                if(
                    slider.scrollLeft >=
                    slider.scrollWidth / 2
                ){

                    slider.scrollLeft = 0;

                }

            }

            requestAnimationFrame(
            animate
            );

        }

        animate();

        // =====================
        // MOBILE
        // =====================

        slider.addEventListener(
        "touchstart",
        ()=>{

            paused = true;

            clearTimeout(
            resumeTimer
            );

        }
        );

        slider.addEventListener(
        "touchend",
        ()=>{

            resumeTimer =
            setTimeout(()=>{

                if(
                    !isSelected()
                ){

                    paused = false;

                }

            },2000);

        }
        );

        // =====================
        // DESKTOP DRAG
        // =====================

        slider.addEventListener(
        "mousedown",
        e=>{

            paused = true;

            isDown = true;

            startX =
            e.pageX -
            slider.offsetLeft;

            scrollLeft =
            slider.scrollLeft;

        }
        );

        slider.addEventListener(
        "mousemove",
        e=>{

            if(!isDown)
            return;

            e.preventDefault();

            const x =
            e.pageX -
            slider.offsetLeft;

            const walk =
            (x - startX) * 2;

            slider.scrollLeft =
            scrollLeft - walk;

        }
        );

        slider.addEventListener(
        "mouseup",
        ()=>{

            isDown = false;

            resumeTimer =
            setTimeout(()=>{

                if(
                    !isSelected()
                ){

                    paused = false;

                }

            },2000);

        }
        );

        slider.addEventListener(
        "mouseleave",
        ()=>{

            isDown = false;

            resumeTimer =
            setTimeout(()=>{

                if(
                    !isSelected()
                ){

                    paused = false;

                }

            },1000);

        }
        );

    });

}