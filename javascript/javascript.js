const sr=ScrollReveal({
    distance:'40px',
    duration:2500,
    reset:true,
});


sr.reveal('.contact-form',{delay:200, origin:'bottom'});
sr.reveal('.ak',{delay:200, origin:'bottom'});
sr.reveal('.nk',{delay:200, origin:'bottom'});
sr.reveal('.card1',{delay:200, origin:'left'});
sr.reveal('.bg',{delay:200, origin:'left'});
sr.reveal('.sub-child1',{delay:200, origin:'left'});

var typed=new Typed(".typing",{
  strings:["","Full Stack Developer"],
  typeSpeed:200,
  BackSpeed:200,
  loop:true

})