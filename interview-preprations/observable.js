const observable$ = new Observable(observer => {
    console.log("Observable executed")
    observer.next(Math.random());
})
observable$.subscribe((value) => console.log(value));
observable$.subscribe((value) => console.log(value));