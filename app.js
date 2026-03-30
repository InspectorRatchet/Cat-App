let breedsData = [];

async function fetchData() {
  try {
    const api_Key =
      "live_mxCg15END9lvbWdYlYCq2swFlmyvt06zBaHkuKXOIviML94hAIswzG83qmiufxai";

    const catBreed = document.getElementById("breed_selector");

    const url = `https://api.thecatapi.com/v1/breeds`;

    const response = await fetch(url, {
      headers: {
        "x-api-key": api_Key,
      },
    });
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    breedsData = data;
    console.log(data);
    catBreed.innerHTML = '<option value="" disabled selected>Select a breed</option>';

    //Gets the breeds and appends them to select element
    data.forEach((breed) => {
      const option = document.createElement("option");
      option.value = breed.id;
      option.textContent = breed.name;
      catBreed.appendChild(option);
    });
  } catch (error) {
    console.error(error);
  }
}

function showBreedImage() {
  const catBreed = document.getElementById("breed_selector");
  const breedImage = document.getElementById("catPic");
  const selectedBreedId = catBreed.value;
  const selectedBreed = breedsData.find(
    (breed) => breed.id === selectedBreedId
  );
  if (selectedBreed) {
    if (selectedBreed.image && selectedBreed.image.url) {
        breedImage.src = selectedBreed.image.url;
        breedImage.style.display = "block";
    } else {
        breedImage.style.display = "none";
    }

    breedBio.textContent = selectedBreed.description;
    breedBio.style.display = "block";
} else {
    breedImage.style.display = "none";
    breedBio.style.display = "none";
}
}


fetchData();
