(function ($) {
    "use strict";

    // Navbar on scrolling
    // $(window).scroll(function () {
    //     if ($(this).scrollTop() > 200) {
    //         $('.navbar').fadeIn('slow').css('display', 'flex');
    //     } else {
    //         $('.navbar').fadeOut('slow').css('display', 'none');
    //     }
    // });


    // Smooth scrolling on the navbar links
    $(".navbar-nav a").on('click', function (event) {
        if (this.hash !== "") {
            event.preventDefault();
            
            $('html, body').animate({
                scrollTop: $(this.hash).offset().top - 45
            }, 1500, 'easeInOutExpo');
            
            if ($(this).parents('.navbar-nav').length) {
                $('.navbar-nav .active').removeClass('active');
                $(this).closest('a').addClass('active');
            }
        }
    });


    // Typed Initiate
    if ($('.typed-text-output').length == 1) {
        var typed_strings = $('.typed-text').text();
        var typed = new Typed('.typed-text-output', {
            strings: typed_strings.split(', '),
            typeSpeed: 100,
            backSpeed: 20,
            smartBackspace: false,
            loop: true
        });
    }


    // Modal Video
    $(document).ready(function () {
        var $videoSrc;
        $('.btn-play').click(function () {
            $videoSrc = $(this).data("src");
        });
        console.log($videoSrc);

        $('#videoModal').on('shown.bs.modal', function (e) {
            $("#video").attr('src', $videoSrc + "?autoplay=1&amp;modestbranding=1&amp;showinfo=0");
        })

        $('#videoModal').on('hide.bs.modal', function (e) {
            $("#video").attr('src', $videoSrc);
        })
    });


    // Scroll to Bottom
    $(window).scroll(function () {
        if ($(this).scrollTop() > 100) {
            $('.scroll-to-bottom').fadeOut('slow');
        } else {
            $('.scroll-to-bottom').fadeIn('slow');
        }
    });


    // Skills
    $('.skill').waypoint(function () {
        $('.progress .progress-bar').each(function () {
            $(this).css("width", $(this).attr("aria-valuenow") + '%');
        });
    }, {offset: '80%'});

    
    // Back to top button
    $(window).scroll(function () {
        if ($(this).scrollTop() > 200) {
            $('.back-to-top').fadeIn('slow');
        } else {
            $('.back-to-top').fadeOut('slow');
        }
    });
    $('.back-to-top').click(function () {
        $('html, body').animate({scrollTop: 0}, 1500, 'easeInOutExpo');
        return false;
    });
    
    // Portfolio overlay toggle for touch devices and keyboard accessibility
    $('.portfolio-item').on('click', function (e) {
        // Don't toggle when clicking a link or button inside the overlay
        if ($(e.target).closest('a, button, .portfolio-actions').length) return;
        $(this).toggleClass('active');
    });

    // Ensure overlays are closed on load (avoid accidental focus showing overlays)
    $(window).on('load', function () {
        $('.portfolio-item.active').removeClass('active');
        // If any portfolio item accidentally receives focus on load, blur it
        $('.portfolio-item:focus').each(function () { this.blur(); });
    });

    // Close overlays when clicking outside
    $(document).on('click touchend', function (e) {
        if (!$(e.target).closest('.portfolio-item').length) {
            $('.portfolio-item.active').removeClass('active');
        }
    });

    // Keyboard accessibility: Enter/Space to toggle, Escape to close
    $('.portfolio-item').on('keydown', function (e) {
        if (e.key === 'Escape') {
            $(this).removeClass('active');
        }
        if (e.key === 'Enter' || e.key === ' ') {
            $(this).toggleClass('active');
            e.preventDefault();
        }
    });
    
})(jQuery);

