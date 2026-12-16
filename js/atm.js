// ცდების მთვლელი
const correctPin = '0420';
const maxAttempts = 3;
let attempts = 0;
let unlocked = false;
let cancelled = false;

// ვეკითხებით
while (attempts < maxAttempts) {
    const pin = prompt(`შეიყვანე PIN (დარჩა ${maxAttempts - attempts} ცდა):`);
    if (pin === null) {
        cancelled = true;
        break;
    }
    //trim იმისათვის რომ ცარიელი პასუხად არ ჩაითვალოს
    if (pin.trim() === '') {
        console.log('PIN ცარიელია — ცდა არ ჩაითვალა');
        continue;
    }
    attempts++;

    if (pin.trim() === correctPin) {
        unlocked = true;
        break;
    }
    console.log(`არასწორი PIN (ცდა ${attempts} / ${maxAttempts})`);
}
//დაბეჭდვა
if (unlocked) {
    console.log(`PIN სწორია — ${attempts} ცდით`);
    alert('მოგესალმებით! ბარათი განბლოკილია');
} else if (cancelled) {
    console.log('ოპერაცია გაუქმდა');
    alert('ოპერაცია გაუქმდა');
} else {
    console.log('ბარათი დაიბლოკა');
    alert('3 არასწორი ცდა — ბარათი დაიბლოკა');
}