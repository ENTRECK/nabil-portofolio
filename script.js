const translations = {
  en: {
    navAbout:"About",navSkills:"Skills",navProjects:"Projects",navExperience:"Journey",navContact:"Contact",letsTalk:"Let's talk ↗",
    availability:"PPLG STUDENT · LEARNING & BUILDING",heroRole:"PPLG Student & aspiring Web Developer",heroDesc:"I'm building my skills in technology, web development, and interface design. I enjoy learning by creating things people can use.",seeWork:"Explore projects",moreAbout:"More about me",
    aboutTitle:'A little about <span class="gradient-text">me.</span>',aboutLead:'I am a student in the <em>Software and Game Development (PPLG)</em> program, interested in turning ideas into digital products through technology.',aboutText:"I am currently strengthening my programming fundamentals, experimenting with projects, and developing creative and solution-oriented thinking. I believe the best learning comes from practice and consistency.",factSchool:"Education",factProgram:"Study Program",factInterest:"Interests",factFocus:"Current Focus",factEsports:"Esports",
    skillsTitle:'Things I am <span class="gradient-text">learning.</span>',skillsNote:"This list represents my learning areas and realistic skill levels.",beginner:"Beginner",learning:"Learning",developing:"Developing",
    projectsTitle:'Experiments & <span class="gradient-text">projects.</span>',projectsNote:"A space to showcase at least three of your best works, including process and contribution.",all:"All",project1:"A website to introduce a profile, skills, and work.",project2:"A maze game concept with challenges and a simple visual style.",project3:"An exploration of a game's main menu and user experience.",viewDetails:"View details ↗",noProjects:"No matching projects.",editHint:"NOTE: REPLACE THE CONTENT, IMAGES, DEMO LINKS, AND REPOSITORIES WITH YOUR ACTUAL WORK.",
    journeyTitle:'My learning <span class="gradient-text">journey.</span>',educationSub:"Student · Software and Game Development (PPLG)",educationDesc:"Learning software development fundamentals, programming logic, and digital product creation.",selfLearning:"Independent Learning",selfLearningSub:"Self practice · Web & game development",selfLearningDesc:"Building learning habits through coding exercises, design exploration, and small projects.",credentialsTitle:"Education & certificates",credentialsDesc:"Add training certificates, courses, or awards that you actually have.",addCredential:"Add a certificate",credentialHint:"Shareable PDF / image",
    notesTitle:'Learning <span class="gradient-text">notes.</span>',notesDesc:"Share your learning process, short tutorials, or reflections from ongoing projects.",writeNote:"Write your first note ↗",statProjects:"Portfolio project slots",statSkills:"Skill areas",statCuriosity:"Curiosity",
    contactTitle:'Have an interesting idea?<br><span class="gradient-text">Let’s connect.</span>',contactDesc:"I'm open to discussions, learning collaborations, and opportunities to grow my skills.",emailMe:"Send an email",replaceContact:"Contact me by email.",backTop:"Back to top ↑",dialogReminder:"Complete these details with the process and contributions you actually made."
  }
};
const root=document.documentElement;
const themeBtn=document.getElementById("themeBtn");
themeBtn.addEventListener("click",()=>{const next=root.dataset.theme==="light"?"dark":"light";root.dataset.theme=next;themeBtn.textContent=next==="light"?"☾":"☼";});
const languageBtn=document.getElementById("languageBtn");let lang="id";
languageBtn.addEventListener("click",()=>{lang=lang==="id"?"en":"id";languageBtn.textContent=lang==="id"?"EN":"ID";document.querySelectorAll("[data-i18n]").forEach(el=>{const key=el.dataset.i18n;if(lang==="en"&&translations.en[key])el.innerHTML=translations.en[key];else if(lang==="id")location.reload();});});
const menuToggle=document.getElementById("menuToggle"),nav=document.getElementById("mainNav");
menuToggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");menuToggle.setAttribute("aria-expanded",open);});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");menuToggle.setAttribute("aria-expanded","false");}));
document.getElementById("year").textContent=new Date().getFullYear();
const cards=[...document.querySelectorAll(".project-card")];let activeFilter="all";
function filterProjects(){const q=document.getElementById("projectSearch").value.toLowerCase();let count=0;cards.forEach(card=>{const ok=(activeFilter==="all"||card.dataset.category===activeFilter)&&card.dataset.title.toLowerCase().includes(q);card.hidden=!ok;if(ok)count++;});document.getElementById("emptyState").hidden=count!==0;}
document.querySelectorAll(".filter").forEach(btn=>btn.addEventListener("click",()=>{document.querySelector(".filter.active").classList.remove("active");btn.classList.add("active");activeFilter=btn.dataset.filter;filterProjects();}));
document.getElementById("projectSearch").addEventListener("input",filterProjects);
const details={
  1:{title:"Personal Portfolio",desc:"Website untuk memperkenalkan profil, keahlian, pendidikan, dan proyek dalam satu tempat.",process:"Riset kebutuhan, menyusun struktur halaman, membuat tampilan responsif, lalu menguji navigasi.",stack:"HTML · CSS · JavaScript",role:"Perencanaan, desain, dan pengembangan (sesuaikan dengan kontribusi asli)."},
  2:{title:"Maze Adventure",desc:"Konsep permainan labirin yang mengajak pemain menemukan jalur menuju tujuan.",process:"Menentukan tujuan permainan, merancang level, dan mencoba alur interaksi.",stack:"Scratch · Pixel Art",role:"Konsep game dan rancangan tampilan (sesuaikan dengan kontribusi asli)."},
  3:{title:"Game Menu UI",desc:"Eksplorasi tampilan menu awal game dengan fokus pada hierarki visual dan kemudahan navigasi.",process:"Membuat referensi visual, menentukan palet warna, dan menyusun tombol menu.",stack:"UI Design · Figma (ubah sesuai alat yang digunakan)",role:"Konsep visual dan desain antarmuka (sesuaikan dengan kontribusi asli)."}
};
const dialog=document.getElementById("projectDialog");
document.querySelectorAll(".detail-link").forEach(btn=>btn.addEventListener("click",()=>{const d=details[btn.dataset.project];document.getElementById("dialogTitle").textContent=d.title;document.getElementById("dialogDescription").textContent=d.desc;document.getElementById("dialogProcess").textContent=d.process;document.getElementById("dialogStack").textContent=d.stack;document.getElementById("dialogRole").textContent=d.role;dialog.showModal();}));
document.getElementById("dialogClose").addEventListener("click",()=>dialog.close());
dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close();});
const contactForm=document.getElementById("contactForm");
contactForm.addEventListener("submit",event=>{
  event.preventDefault();
  const name=document.getElementById("contactName").value.trim();
  const sender=document.getElementById("contactEmail").value.trim();
  const message=document.getElementById("contactMessage").value.trim();
  if(!name||!message)return;
  const subject=encodeURIComponent("Pesan dari website — "+name);
  const body=encodeURIComponent("Nama: "+name+"\\nEmail: "+(sender||"Tidak dicantumkan")+"\\n\\nPesan:\\n"+message);
  window.location.href="mailto:nabilabdillah104@gmail.com?subject="+subject+"&body="+body;
});
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("visible");observer.unobserve(entry.target);}}),{threshold:.12});
document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));
window.addEventListener("scroll",()=>{const max=document.documentElement.scrollHeight-innerHeight;document.getElementById("progress").style.width=(max>0?scrollY/max*100:0)+"%";});