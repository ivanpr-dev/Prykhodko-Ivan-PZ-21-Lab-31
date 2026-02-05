async function fetchDataInParallel() {
    try {
        const [data1, data2, data3] = await Promise.all([
            fetch('https://jsonplaceholder.typicode.com/posts/1').then((res) => res.json()),
            fetch('https://jsonplaceholder.typicode.com/posts/2').then((res) => res.json()),
            fetch('https://jsonplaceholder.typicode.com/posts/3').then((res) => res.json()),
        ]);
        console.log('Dataset 1:', data1);
        console.log('Dataset 2:', data2);
        console.log('Dataset 3:', data3);
    } catch (error) {
        console.error('Error:', error);
    }
}

fetchDataInParallel();