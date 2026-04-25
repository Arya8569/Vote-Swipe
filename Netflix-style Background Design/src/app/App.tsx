import { useState, useEffect } from 'react';
import poster1 from '../imports/image.png';
import poster2 from '../imports/image-1.png';
import poster3 from '../imports/image-2.png';

export default function App() {
  const allMovieImages = [
    poster1,
    poster2,
    poster3,
    "https://images.unsplash.com/photo-1562613536-2808a19f2e39?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxM3x8Y2xhc3NpYyUyMGZpbG1zJTIwdmludGFnZSUyMHBvc3RlcnN8ZW58MXx8fHwxNzc3MDk2ODEzfDA&ixlib=rb-4.1.0&q=80&w=1080",
    "https://images.unsplash.com/photo-1577387195075-2ebe489a1198?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxNnx8aG9sbHl3b29kJTIwZmlsbSUyMHBvc3RlcnMlMjBjaW5lbWF8ZW58MXx8fHwxNzc3MDk3MjYxfDA&ixlib=rb-4.1.0&q=80&w=1080",
    "https://images.unsplash.com/photo-1572188863110-46d457c9234d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw4fHxtb3ZpZSUyMHBvc3RlcnN8ZW58MXx8fHwxNzc3MDk2ODA5fDA&ixlib=rb-4.1.0&q=80&w=1080",
    "https://images.unsplash.com/photo-1573917308539-f1ba0c83ae4e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw5fHxob2xseXdvb2QlMjBmaWxtJTIwcG9zdGVycyUyMGNpbmVtYXxlbnwxfHx8fDE3NzcwOTcyNjF8MA&ixlib=rb-4.1.0&q=80&w=1080",
    "https://images.unsplash.com/photo-1728724383030-5ac7f7a645d8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxibG9ja2J1c3RlciUyMG1vdmllcyUyMGVudGVydGFpbm1lbnR8ZW58MXx8fHwxNzc3MDk3MjYyfDA&ixlib=rb-4.1.0&q=80&w=1080",
    "https://images.unsplash.com/photo-1739075663486-d4247aee8239?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw1fHxjbGFzc2ljJTIwZmlsbXMlMjB2aW50YWdlJTIwcG9zdGVyc3xlbnwxfHx8fDE3NzcwOTY4MTN8MA&ixlib=rb-4.1.0&q=80&w=1080",
    "https://images.unsplash.com/photo-1622927254841-21f273c7a6e9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxNnx8Y2xhc3NpYyUyMGZpbG1zJTIwdmludGFnZSUyMHBvc3RlcnN8ZW58MXx8fHwxNzc3MDk2ODEzfDA&ixlib=rb-4.1.0&q=80&w=1080",
    "https://images.unsplash.com/photo-1593600014171-b11561e74ac5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxjbGFzc2ljJTIwZmlsbXMlMjB2aW50YWdlJTIwcG9zdGVyc3xlbnwxfHx8fDE3NzcwOTY4MTN8MA&ixlib=rb-4.1.0&q=80&w=1080",
    "https://images.unsplash.com/photo-1753944847480-92f369a5f00e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxMXx8bW92aWUlMjBwb3N0ZXJzfGVufDF8fHx8MTc3NzA5NjgwOXww&ixlib=rb-4.1.0&q=80&w=1080",
    "https://images.unsplash.com/photo-1761948245703-cbf27a3e7502?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxMnx8bW92aWUlMjBwb3N0ZXJzfGVufDF8fHx8MTc3NzA5NjgwOXww&ixlib=rb-4.1.0&q=80&w=1080",
    "https://images.unsplash.com/photo-1725046207805-364ba23338cf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxN3x8aG9sbHl3b29kJTIwZmlsbSUyMHBvc3RlcnMlMjBjaW5lbWF8ZW58MXx8fHwxNzc3MDk3MjYxfDA&ixlib=rb-4.1.0&q=80&w=1080",
    "https://images.unsplash.com/photo-1619164816991-22d393238d8f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxMHx8bW92aWUlMjBwb3N0ZXJzfGVufDF8fHx8MTc3NzA5NjgwOXww&ixlib=rb-4.1.0&q=80&w=1080",
    "https://images.unsplash.com/photo-1569793667639-dae11573b34f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxMnx8Y2xhc3NpYyUyMGZpbG1zJTIwdmludGFnZSUyMHBvc3RlcnN8ZW58MXx8fHwxNzc3MDk2ODEzfDA&ixlib=rb-4.1.0&q=80&w=1080",
    "https://images.unsplash.com/photo-1662466819269-baa6c42ac86c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw5fHxjbGFzc2ljJTIwZmlsbXMlMjB2aW50YWdlJTIwcG9zdGVyc3xlbnwxfHx8fDE3NzcwOTY4MTN8MA&ixlib=rb-4.1.0&q=80&w=1080",
    "https://images.unsplash.com/photo-1715305278832-4e4a15d1a083?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxOXx8Y2xhc3NpYyUyMGZpbG1zJTIwdmludGFnZSUyMHBvc3RlcnN8ZW58MXx8fHwxNzc3MDk2ODEzfDA&ixlib=rb-4.1.0&q=80&w=1080",
    "https://images.unsplash.com/photo-1756412955475-7e1ed16869af?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxN3x8bW92aWUlMjBwb3N0ZXJzfGVufDF8fHx8MTc3NzA5NjgwOXww&ixlib=rb-4.1.0&q=80&w=1080",
    "https://images.unsplash.com/photo-1766471901200-44196760e2c8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxMXx8Y2xhc3NpYyUyMGZpbG1zJTIwdmludGFnZSUyMHBvc3RlcnN8ZW58MXx8fHwxNzc3MDk2ODEzfDA&ixlib=rb-4.1.0&q=80&w=1080"
  ];

  const [displayedImages, setDisplayedImages] = useState(allMovieImages.slice(0, 15));
  const [imagePool, setImagePool] = useState([...allMovieImages]);

  useEffect(() => {
    const interval = setInterval(() => {
      const randomIndex = Math.floor(Math.random() * 15);

      setDisplayedImages(prev => {
        const newImages = [...prev];
        const availableImages = imagePool.filter(img => !newImages.includes(img));

        if (availableImages.length === 0) {
          const randomImage = allMovieImages[Math.floor(Math.random() * allMovieImages.length)];
          newImages[randomIndex] = randomImage;
        } else {
          const randomImage = availableImages[Math.floor(Math.random() * availableImages.length)];
          newImages[randomIndex] = randomImage;
        }

        return newImages;
      });
    }, 800);

    return () => clearInterval(interval);
  }, [imagePool, allMovieImages]);

  return (
    <div className="size-full relative overflow-hidden bg-black">
      <div className="absolute inset-0 grid grid-cols-5 grid-rows-3 gap-0">
        {displayedImages.map((image, index) => (
          <div
            key={index}
            className="relative overflow-hidden"
          >
            <img
              src={image}
              alt=""
              className="size-full object-cover scale-110 animate-slow-zoom transition-all duration-500 ease-in-out"
              style={{ opacity: 0.4 }}
            />
          </div>
        ))}
      </div>

      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-transparent to-black/80" />

      <div className="relative z-10 size-full flex flex-col items-center justify-center text-white px-8">
        <h1 className="text-7xl mb-4 animate-fade-in">Welcome</h1>
        <p className="text-2xl opacity-80 animate-fade-in" style={{ animationDelay: "0.3s" }}>Unlimited movies, TV shows, and more</p>
      </div>
    </div>
  );
}