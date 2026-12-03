
var movies = [
  {id: 1, title: "The Super Mario Galaxy Movie", genre: "Animation", year: 2026, poster: "images/mario-galaxy.jpg", trailer: "https://www.imdb.com/video/vi1390398233/?playlistId=tt28650488&ref_=tt_ov_ov_vi", info: "Mario and his friends head into space in the sequel to The Super Mario Bros. Movie."},
  {id: 2, title: "Michael", genre: "Biography", year: 2026, poster: "images/michael.jpg", trailer: "https://www.imdb.com/video/vi977259289/?playlistId=tt11378946&ref_=tt_ov_ov_vi", info: "A biopic about the life of Michael Jackson."},
  {id: 3, title: "Project Hail Mary", genre: "Science Fiction", year: 2026, poster: "images/project-hail-mary.jpg", trailer: "https://www.imdb.com/video/vi2262223385/?playlistId=tt12042730&ref_=tt_ov_ov_vi", info: "A science teacher wakes up alone on a spaceship and has to save Earth. Based on the book by Andy Weir."},
  {id: 4, title: "Hoppers", genre: "Animation", year: 2026, poster: "images/hoppers.jpg", trailer: "https://www.imdb.com/video/vi692570137/?playlistId=tt26443616&ref_=tt_ov_ov_vi", info: "A funny animated film from Pixar."},
  {id: 5, title: "Wuthering Heights", genre: "Romance", year: 2026, poster: "images/wuthering-heights.jpg", trailer: "https://www.imdb.com/video/vi2438907929/?playlistId=tt32897959&ref_=tt_ov_ov_vi", info: "A new film version of Emily Bronte's classic novel."},
  {id: 6, title: "Scream 7", genre: "Horror", year: 2026, poster: "images/scream-7.jpg", trailer: "https://www.imdb.com/video/vi1845480217/?playlistId=tt27047903&ref_=tt_ov_ov_vi", info: "The latest film in the Scream horror series."},
  {id: 7, title: "Backrooms", genre: "Horror", year: 2026, poster: "images/backrooms.jpg", trailer: "https://www.imdb.com/video/vi1178061593/?playlistId=tt26657236&ref_=tt_ov_ov_vi", info: "A horror film based on the Backrooms stories from the internet."},
  {id: 8, title: "The Odyssey", genre: "Adventure", year: 2026, poster: "images/the-odyssey.jpg", trailer: "https://www.imdb.com/video/vi2555431705/?playlistId=tt33764258&ref_=tt_ov_pr_ov_vi", info: "Christopher Nolan's film of Homer's ancient Greek epic."},
  {id: 9, title: "Avatar: Fire and Ash", genre: "Science Fiction", year: 2025, poster: "images/avatar-fire-and-ash.jpg", trailer: "https://www.imdb.com/video/vi2953299993/?playlistId=tt1757678&ref_=tt_ov_pr_ov_vi", info: "The third Avatar film, back on the planet Pandora."},
  {id: 10, title: "Zootopia 2", genre: "Animation", year: 2025, poster: "images/zootopia-2.jpg", trailer: "https://www.imdb.com/video/vi2794375961/?playlistId=tt26443597&ref_=tt_ov_ov_vi", info: "Judy Hopps and Nick Wilde return in the Disney sequel."},
  {id: 11, title: "Wicked: For Good", genre: "Musical", year: 2025, poster: "images/wicked-for-good.jpg", trailer: "https://www.imdb.com/video/vi1745274905/?playlistId=tt19847976&ref_=tt_ov_ov_vi", info: "The second part of the Wicked musical movie."},
  {id: 12, title: "Sinners", genre: "Horror", year: 2025, poster: "images/sinners.jpg", trailer: "https://www.imdb.com/video/vi2383464729/?playlistId=tt31193180&ref_=tt_ov_pr_ov_vi", info: "Ryan Coogler's vampire horror film set in 1930s Mississippi."},
  {id: 13, title: "Drag Me To Hell", genre: "Horror", year: 2009, poster: "images/image-drag-me-to-hell.jpg", trailer:"https://www.imdb.com/video/vi3899917081/?playlistId=tt1127180&ref_=tt_ov_pr_ov_vi", info: "Drag Me to Hell follows Christine, a bank loan officer who denies an elderly woman’s mortgage extension and is soon subjected to an escalating supernatural curse."},
  {id: 14, title: "Cyborg X", genre: "Science Fiction", year: 2016, poster:"images/OIP.jpg", trailer: "https://www.imdb.com/video/vi3908747033/?playlistId=tt3899262&ref_=tt_ov_pr_ov_vi", info: "Cyborg X follows a small band of survivors in a post-apocalyptic wasteland as they battle an army of cyborgs and drones controlled by a cyber virus that has taken over a weapons manufacturer."},
  {id: 15, title: "Twilight saga", genre: "Romance", year: 2008, poster: "images/twilight.jpg", trailer:"https://www.imdb.com/video/vi3868591385/?playlistId=tt1259571&ref_=tt_ov_pr_ov_vi",info:"The Twilight Saga is a series of romantic vampire fantasy films based on the book series Twilight by Stephenie Meyer."},
  {id: 16, title: "Hotel Transylvania", genre: "Animation", year: 2012, poster: "images/transylvania.jpg", trailer:"https://www.imdb.com/video/vi2571739673/?playlistId=tt0837562&ref_=tt_ov_ov_vi", info: "Hotel Transylvania is an American media franchise created by Todd Durham and owned by Sony Pictures Animation."},
  {id: 17 ,title: "Alita", genre: "Science Fiction", year: 2019, poster: "images/alita.jpg", trailer:"https://www.imdb.com/video/vi3682056729/?playlistId=tt0437086&ref_=tt_ov_ov_vi", info: " Battle Angel follows a cyborg revived in Iron City with no memory of her past, who discovers extraordinary abilities while seeking answers about her identity. " },
  {id: 18 ,title: "Transformers", genre: "Science Fiction", year: 2023, poster: "images/transformers.jpg", trailer: "https://www.imdb.com/video/vi4232692761/?playlistId=tt5090568&ref_=tt_ov_ov_vi",info:"Transformers: Rise of the Beasts is a 2023 action-packed sci-fi film and the seventh installment in the Transformers franchise, introducing the Maximals alongside the Autobots."}, 
  {id: 19 ,title: "Jurassic Park", genre: "Science Fiction", year: 1993, poster: "images/jurassic.jpg", trailer: "https://www.imdb.com/video/vi177055257/?playlistId=tt0107290&ref_=tt_ov_ov_vi", info: "Jurassic Park follows paleontologists and other visitors invited to inspect a dinosaur theme park, where a security failure turns the tour into a fight for survival."},
  {id: 20 ,title: "Ali", genre: "Biography", year: 2001, poster: "images/ali.jpg", trailer: "https://www.imdb.com/video/vi2319302425/?playlistId=tt0248667&ref_=tt_ov_pr_ov_vi", info: "Ali is a 2001 American epic biographical sports drama film co-written, produced and directed by Michael Mann."},
  {id: 21 ,title: "A beautiful mind", genre: "Biography", year: 2001, poster: "images/beautiful-mind.jpg", trailer: "https://www.imdb.com/video/vi1801239321/?playlistId=tt0268978&ref_=tt_ov_ov_vi", info: "A Beautiful Mind follows brilliant mathematician John Nash as academic success and secret cryptography work collide with a frightening struggle to distinguish reality from delusion."},
  {id: 22 ,title: "Malcolm X", genre: "Biography", year: 1992, poster: "images/malcolm.jpg", trailer: "https://www.imdb.com/video/vi2319302425/?playlistId=tt0248667&ref_=tt_ov_pr_ov_vi", info: "Malcolm X follows Malcolm Little from a troubled childhood and criminal years through prison, religious awakening, leadership, and a profound evolution in his views."},
  {id: 23 ,title: "Police Academy", genre: "Action", year: 1984, poster: "images/police-acadeemy.jpg", trailer: "https://www.imdb.com/video/vi3019030297/?playlistId=tt0087928&ref_=tt_ov_pr_ov_vi", info: "Police Academy follows carefree troublemaker Carey Mahoney and a group of unconventional recruits forced into a police academy after entry standards are dropped. They endure harsh training, rivalries and escalating chaos before facing a real crisis."}
];


function getMyList() {
  var saved = localStorage.getItem("myList");
  if (saved == null) {
    return [];
  }
  return JSON.parse(saved);
}

function addToList(id) {
  var list = getMyList();
  if (list.indexOf(id) != -1) {
    alert("That one is already in your list.");
    return;
  }
  list.push(id);
  localStorage.setItem("myList", JSON.stringify(list));
  alert("Added to My List!");
}

function removeFromList(id) {
  var list = getMyList();
  var newList = [];
  for (var i = 0; i < list.length; i++) {
    if (list[i] != id) {
      newList.push(list[i]);
    }
  }
  localStorage.setItem("myList", JSON.stringify(newList));
  showSaved();
}


function showMovies(list, boxId, isSaved) {
  var box = document.getElementById(boxId);
  var html = "";
  for (var i = 0; i < list.length; i++) {
    var m = list[i];
    html += '<div class="movie">';
    html += '<a href="' + m.trailer + '" target="_blank"><img src="' + m.poster + '" alt="' + m.title + '"></a>';
    html += '<h3>' + m.title + '</h3>';
    html += '<p class="small">' + m.genre + ", " + m.year + '</p>';
    html += '<p>' + m.info + '</p>';
    if (isSaved) {
      html += '<button onclick="removeFromList(' + m.id + ')">Remove</button>';
    } else {
      html += '<button onclick="addToList(' + m.id + ')">Add to My List</button>';
    }
    html += '</div>';
  }
  if (list.length == 0) {
    html = "<p>No movies found.</p>";
  }
  box.innerHTML = html;
}


function showHome() {
  showMovies(movies.slice(0, 5), "homeMovies", false);
}

// browse page: search box + genre dropdown
function filterMovies() {
  var text = document.getElementById("search").value.toLowerCase();
  var genre = document.getElementById("genre").value;
  var results = [];
  for (var i = 0; i < movies.length; i++) {
    var m = movies[i];
    var matchText = m.title.toLowerCase().indexOf(text) != -1 || m.info.toLowerCase().indexOf(text) != -1;
    var matchGenre = genre == "All" || m.genre == genre;
    if (matchText && matchGenre) {
      results.push(m);
    }
  }
  showMovies(results, "allMovies", false);
  document.getElementById("count").innerHTML = "Showing " + results.length + " of " + movies.length + " movies";
}

// my list page
function showSaved() {
  var ids = getMyList();
  var saved = [];
  for (var i = 0; i < movies.length; i++) {
    if (ids.indexOf(movies[i].id) != -1) {
      saved.push(movies[i]);
    }
  }
  if (saved.length == 0) {
    document.getElementById("savedMovies").innerHTML = "<p>You haven't saved anything yet. Go to Browse and click Add to My List.</p>";
  } else {
    showMovies(saved, "savedMovies", true);
  }
}

// about page contact form
function checkForm() {
  var name = document.getElementById("name").value;
  var message = document.getElementById("message").value;
  if (name == "" || message == "") {
    alert("Please fill in your name and a message.");
    return false;
  }
  alert("Thanks " + name + "! (This is just a school project so the message wasn't really sent.)");
  return false;
}
