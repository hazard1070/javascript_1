


const cat = {
    name: 'mutoni',
    age: 28,
    sex: 'female',
    whatName() {
        return this.name;
    }
}
console.log(cat.whatName());

//

const dogFuctory = (name, age, sex) =>  {
    return {
        name: name,
        age: age,
        sex: sex,
        bark () {
            console.log('fiston');
        }
    
    };
};
//
const engine = {
    start(adverb) {
        console.log(`the engine start to ${adverb}`);
    },
    sputter: () => {
        console.log('the sparter.....')
    },
}
engine.start('noiselly')
engine.sputter()

//
const myCat = {
    __name: 'mutoni',
    get name() {
        return this.__name;
    },
    set name(newName) {
        this.__name = newName;
    }

};
console.log(myCat.name);
myCat.name = 'fiston';
//
class Dog {
  constructor(name) {
    this._name = name;  
  }
  
  introduce() { 
    console.log('This is ' + this._name + ' !');  
  }
  
 
  static bark() {
    console.log('Woof!');  
  }
}

const myDog = new Dog('Buster');
myDog.introduce();


Dog.bark();
//
class Song {
    constructor() {
        this.titles;
        this.author;
    }
    play() {
        console.log('song playing');
    }
}
const mySong = new Song();
mySong.play();
//
class Mine {
    constructor (name, age) {
        this.name = name;
        this.age = age;
    }
}
const myMine = new Mine('i love mutoni');
console.log(myMine.name);
//
class Song {
    play() {
        console.log('now playing');
    }
    stop() {
        console.log('stop playing')
    }
}
    
   class media {
    constructor(info) {
        this.publicDate = info.publicDate;
        this.name = info.name;
    }
   }
   class song extends media {
    constructor(songData) {
        super(songData);
        this.artist = songData.artist;
    }
   }
   //
   const mySong = new song({
    name: 'fiston',
    publicDate: 2568,
    artist: 'melody'
   })
   console.log(mySong.name);
   console.log(mySong.publicDate);
   console.log(mySong.artist);
   
//
export default function add(x,y) {
    return x + y;
}
export function subtruct(x,y) {
    return x - y;
}
function duplicate(x) {
    return x * 2;
}
function multiply(x,y) {
    return x * y;
}
export {
    multiply,
    duplicate
}

//
function add(x,y){
    return x + y;
}
function subtruct(x,y){
    return x - y;
}
function duplicate(x){
    return x * 2;
}
function multiply(x,y) {
    return x * y;
}

module.exports = {
    add,
    subtruct,
    multiply,
    duplicate
}
//
const promise = new Promise((resolve, reject) => {
    const res = true;

    if (res) {
        resolve('Resolved!');
    }
    else {
        reject(Error('Error'));
    }
});
promise.then((res) => console.log(res), (err) => console.error(err));
//
const executorFn = ((resolve, reject) => {
    resolve('resoleved!');
});
const promise = new Promise(executorFn);

//
const loginAlert = () => {
    console.log('login');
};
setTimeout(loginAlert, 6000);

//
const promise = new Promise((resolve, reject) =>{
    setTimeout(() => {
        resolve('Resolved!');
    }, 200);
});
promise.then((res) => {
    console.log(res);
}, (err) => {
    console.log(err);
});

//
const promise = new Promise((resolve, reject) => {
    setTimeout(() => {
        reject(Error('promises rejected unconditionally'));
    }, 1000);
});
promise.then((res) => {
    console.log(value);
});
promise.catch((err) => {
    console.error(err);
});

//
const promise1 = new Promise((resolve, reject) => {
    setTimeout(() => {
        resolve(3);

    }, 3000);
});
const promise2 = new Promise((resolve, reject) => {
    setTimeout(() => {
        resolve(6);
    }, 200);
});

Promise.all([promise1, promise2]).then((res) => {
    console.log(res[0]);
    console.log(res[1]);
});
//
const promise = new Promise((resolve, reject) => {
    setTimeout(() => {
        resolve('*');
    }, 2000);
});
const twoStar = (star) => {
    return star + star;
};
const twoDolt = (star) => {
    return star + '.';
};
const print = (val) => {
    console.log(val);
}
promise.then(twoStar).then(twoDolt).then(print);

//
const executorFn = (resolve, reject) => {
    console.log('the executor');
};
const promise = new Promise(executorFn);

//
const promise = new Promise(resolve => setTimeout(() => resolve('dAlan'), 100));

promise.then(res => {
  return res === 'Alan' ? Promise.resolve('Hey Alan!') : Promise.reject('Who are you?')
}).then((res) => {
  console.log(res)
}, (err) => {
  console.error(err)
});
//
const mock = (success, timeout = 1000) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if(success) {
        resolve({status: 200, data:{}});
      } else {
        reject({message: 'Error'});
      }
    }, timeout);
  });
}
const someEvent = async () => {
  try {
    await mock(true, 1000);
  } catch (e) {
    console.log(e.message);
  }
}

//
function helloWorld() {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve('hello world!');
        }, 2000);
    })
}
const msg = async function(){
    const msg = await helloWorld();
    console.log('message:', msg);
    
}

const msg1 = async () => {
    const msg = await helloWorld();
    console.log('message:', msg);
}

msg();
msg1();

//
 let pro1 = Promise.resolve(5);
 let pro2 = 44;
 let pro3 = new Promise(function(resolve, reject) {
    setTimeout(resolve, 100, 'foo');
 })
 Promise.all([pro1, pro2, pro3]).then(function(values) {


 console.log(values) 
});

//
function helloWorld() {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve('hello world!');
        }, 2000)
    });
}
async function msg() {
    const msg = await helloWorld()
    console.log('message:', msg);
    
}
msg();

//
let json = '{"age": 30}';

try {
    const user = JSON.parse(json);
    console.log(user.name);
} catch (e) {
    console.error("invalid name!")
    
}
   
   //
   const jsonObj = {
    "name": "fiston",
    "age": 45,
    "id": "AA35"
   };
   const xhr = new XMLHttpRequest();
   xhr.open('GET', 'mynewcite.com/getJson');
   const req = new XMLHttpRequest();
   req.responseType = 'json';
   req.open('GET', '/getdat?id=65');
   req.onload = () => {
    console.log(xhr.response);
   };
   req.send();
    
   //
   const data = {
  fish: 'Salmon',
  weight: '1.5 KG',
  units: 5
};
const xhr = new XMLHttpRequest();
xhr.open('POST', '/inventory/add');
xhr.responseType = 'json';
xhr.send(JSON.stringify(data));

xhr.onload = () => {
  console.log(xhr.response);
};
//

fetch(url, {
    method: 'POST',
    headers: {
        'Content-type': 'application/json',
        'apikey': apiKey
    },
    body: 'data'
}

).then(response => {
    if (response.ok) {
        return response.json();

    } 
    throw new Error('request failed!');
    
}, NetworkError => {
    console.log(NetworkError.message);
})


//

fetch('url-that-returns-json')
.then(response => response.json())
.then(jsonResponse => {
    console.log(jsonResponse);
});

//
fetch('url') 
.then(
    response => {
    console.log(response);
},
rejection => {
    console.error(rejection.message);
});


//
fetch('https://api-xxx.com/endpoint', {
  method: 'POST',
 body: JSON.stringify({id: "200"})
}).then(response => {
  if(response.ok){
	  return response.json();  
  }
	throw new Error('Request failed!');
}, networkError => {
  console.log(networkError.message);
}).then(jsonResponse => {
  console.log(jsonResponse);
})

//
const getSuggestions = async () => {
  const wordQuery = inputField.value;
  const endpoint = `${url}${queryParams}${wordQuery}`;
  try{
const response = await fetch(endpoint, {cache: 'no-cache'});
    if(response.ok){
      const jsonResponse = await response.json()
    }
  }
  catch(error){
    console.log(error)
  }
}
