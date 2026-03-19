const cl = console.log;

let BASE_URL = "https://crud--post-project-default-rtdb.firebaseio.com/"
let POST_URL=`${BASE_URL}/post.json`

function onRemove(eve){

Swal.fire({
  title: "Are you sure, you want to remove this post ?",
  showCancelButton: true,
  confirmButtonText: "Remove",
  
}).then((result) => {

  cl(result)

  if(result.isConfirmed){

    let REMOVE_ID = eve.closest('.col-md-4').id
    cl(REMOVE_ID)

    let REMOVE_URL = `${BASE_URL}/post/${REMOVE_ID}.json`

    spinner.classList.remove('d-none')

    let xhr = new XMLHttpRequest()

    xhr.open("DELETE", REMOVE_URL, true)

    xhr.send()

    xhr.onload = function(){

      if(xhr.status >= 200 && xhr.status < 300){

        eve.closest('.col-md-4').remove()

        spinner.classList.add('d-none')

        snakBar(`The post with id ${REMOVE_ID} is removed successfully`, "success")

      }else{

        spinner.classList.add('d-none')

        snakBar(`Something went wrong`, "error")

      }

    }

  }

})

}




































