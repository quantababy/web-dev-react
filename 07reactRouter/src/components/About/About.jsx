import React from 'react'

export default function About() {
  return (
      <div className="py-16 bg-white">
          <div className="container m-auto px-6 text-gray-600 md:px-12 xl:px-6">
              <div className="space-y-6 md:space-y-0 md:flex md:gap-6 lg:items-center lg:gap-12">
                  <div className="md:5/12 lg:w-5/12">
                      <img
                          src="https://imgs.search.brave.com/-xOUDsbqYvyW9v_1NDs6f-5u_QRhyRIxKrpOzXjNM0c/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9yZXMu/Y2xvdWRpbmFyeS5j/b20vdmlzdGFwcmlu/dC9pbWFnZXMvZl9h/dXRvLHFfYXV0by92/MTcwNjA4OTQ5OS9p/ZGVhcy1hbmQtYWR2/aWNlLXByb2QvZW4t/dXMvYXR0YWNobWVu/dF80MzgwNTczNy1l/MTQ5NDAwNjk1NTY0/OS9hdHRhY2htZW50/XzQzODA1NzM3LWUx/NDk0MDA2OTU1NjQ5/LmpwZz9faT1BQQ"
                          alt="image"
                      />
                  </div>
                  <div className="md:7/12 lg:w-6/12">
                      <h2 className="text-2xl text-gray-900 font-bold md:text-4xl">
                          React development is carried out by passionate developers
                      </h2>
                      <p className="mt-6 text-gray-600">
                          Lorem ipsum dolor, sit amet consectetur adipisicing elit. Eum omnis voluptatem
                          accusantium nemo perspiciatis delectus atque autem! Voluptatum tenetur beatae unde
                          aperiam, repellat expedita consequatur! Officiis id consequatur atque doloremque!
                      </p>
                      <p className="mt-4 text-gray-600">
                          Nobis minus voluptatibus pariatur dignissimos libero quaerat iure expedita at?
                          Asperiores nemo possimus nesciunt dicta veniam aspernatur quam mollitia.
                      </p>
                  </div>
              </div>
          </div>
      </div>
  );
}