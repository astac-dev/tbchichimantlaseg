(function($) {
	"use strict"
	
	// Preloader
	$(window).on('load', function() {
		$("#preloader").delay(600).fadeOut();
	});

	// Mobile Toggle Btn
	$('.navbar-toggle').on('click',function(){
		$('#header').toggleClass('nav-collapse');
	});

	// Cerrar menú móvil al tocar cualquier enlace
	$('#nav .main-menu a').on('click', function() {
		$('#header').removeClass('nav-collapse');
	});

	// Cerrar menú móvil al tocar fuera del panel
	$(document).on('click', function(e) {
		var $header = $('#header');
		if ($header.hasClass('nav-collapse') && !$(e.target).closest('#nav, .navbar-toggle').length) {
			$header.removeClass('nav-collapse');
		}
	});
	
}
)(jQuery);