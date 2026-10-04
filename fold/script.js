function makeBoxes() {
    var $pattern = $('#pattern');
    var winWRounded = Math.floor($(window).width()/50);
    var winHRounded = Math.floor($(window).height()/50)
    var numberOfBoxes = winWRounded * winHRounded;
    
    $pattern.html('');
    
    for (var i=0; i < numberOfBoxes; i++) {
    $pattern.prepend('<div class="pattern' + Math.floor((Math.random()*8)+1) + '" />');
    }
    
    $pattern.css({
    width: winWRounded * 50,
    marginTop: -(winHRounded*50)/2,
    marginLeft: -(winWRounded*50)/2
    });
}

makeBoxes();

$(window).on('click resize', makeBoxes);

document.addEventListener('contextmenu', event => event.preventDefault());

document.addEventListener('keydown', (event) => {
    if (
        event.key === 'F12' ||
        (event.ctrlKey && event.shiftKey && (event.key === 'I' || event.key === 'J')) ||
        (event.ctrlKey && event.key === 'u')
    ) {
        event.preventDefault();
    }
});