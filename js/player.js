class Jukebox {
    constructor(albums) {
        this.albums = []
    }
    addAlbum = function(album) {
        this.albums.push(album)
    }
    favoriteAlbum = function() {
        let max = -1, fav
        for (let i = 0; i < this.albums.length; i++) {
            if (this.albums[i].played > max) {
                max = this.albums[i].played
                fav = this.albums[i]
            }
        }
        return fav.display()
    }
}

class Album {
    constructor(artist, title) {
        this.artist = artist
        this.title = title
        this.played = 0
    }
    play = function() {
        this.played += 1
    }
    display = function() {
        return `${this.artist} : ${this.title}. The album has been played ${this.played} times.`
    }
}

// Store artists/albums in an array
        const albumData = [
            {
                artist: "Lady Gaga",
                title: "Mayhem"
            },
            {
                artist: "Bruno Mars",
                title: "Romantic Tour"
            },
            {
                artist: "Lorde",
                title: "Pure Heroine"
            }
        ];

var jbox = new Jukebox()

  const albumSelect = document.getElementById("albumSelect");
  const output = document.getElementById("output");


// Loop through albumData
        for (let i = 0; i < albumData.length; i++) {

            // Create a new Album instance
            const album = new Album(
                albumData[i].artist,
                albumData[i].title
            );

            // Add album to Jukebox
            jbox.addAlbum(album);

            // Add album to dropdown
            const option = document.createElement("option");

            option.value = i;
            option.textContent =
                albumData[i].artist + " - " + albumData[i].title;

            albumSelect.appendChild(option);
        }


        // Play selected album
        document.getElementById("playButton").onclick = function() {

            const selectedIndex = albumSelect.value;
            const selectedAlbum = jbox.albums[selectedIndex];

            selectedAlbum.play();

            output.textContent =
                "Now playing: " + selectedAlbum.display();
        };


        // Display favorite album
        document.getElementById("favoriteButton").onclick = function() {

            output.textContent =
                "Your favorite album is: " +
                jbox.favoriteAlbum();
        };