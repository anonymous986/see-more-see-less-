let paragraph = document.getElementById("paragraph")
let btn = document.getElementById("expand")



let expandParaText = `Lorem ipsum, dolor sit amet consectetur adipisicing elit. Hic, earum odit architecto nulla quaerat quas tempora reprehenderit adipisci ullam molestias, repellendus consequuntur facilis numquam officia laboriosam quasi laudantium voluptates nisi consectetur. Nemo quod iure expedita odit maxime magni, ullam eligendi unde libero nostrum rem similique eius officiis, delectus vitae at animi accusantium, illo repudiandae nulla. Culpa doloribus delectus facere ducimus molestias consequuntur vel id fugiat eaque sint quia nostrum deleniti repudiandae voluptatem libero aliquam earum odit ipsum mollitia, a quis saepe minima cupiditate accusantium! Consectetur obcaecati temporibus aut, quam deleniti labore dolor nam, provident dolore facere asperiores nisi culpa odit..`


function expand() {

    if (btn.innerText.toLowerCase() == "see more") {
        paragraph.innerHTML = expandParaText
        btn.innerHTML = "See Less"
    } else {
        btn.innerHTML = "See More"
        paragraph.innerHTML = expandParaText.slice(0, 200)
    }

}