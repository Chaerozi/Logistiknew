import { useState } from 'react';
import { motion } from 'framer-motion';
import { Play } from 'lucide-react';
import { Container, SectionTitle, VideoCard, VideoModal } from '../common';
import { videos } from '../../constants/videos';
import { Video } from '../../types';

const VideoGallery = () => {
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleVideoClick = (video: Video) => {
    setSelectedVideo(video);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedVideo(null), 300);
  };

  return (
    <section id="videos" className="relative overflow-hidden bg-white py-16 sm:py-24 lg:py-32">
      {/* Background decorations */}
      <div className="absolute inset-0 bg-gradient-to-br from-brand-background/50 via-transparent to-white" />
      <div className="absolute top-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-primary/10 to-transparent" />

      {/* Gradient orbs */}
      <div className="absolute -top-48 -right-48 h-96 w-96 rounded-full bg-gradient-to-bl from-primary/10 to-transparent blur-3xl" />
      <div className="absolute -bottom-48 -left-48 h-96 w-96 rounded-full bg-gradient-to-tr from-accent/10 to-transparent blur-3xl" />

      {/* Film strip decoration (hidden on mobile, purely decorative) */}
      <div className="absolute top-20 left-0 right-0 hidden h-8 opacity-5 sm:block">
        <div className="flex justify-between px-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="h-8 w-2 rounded bg-primary" />
          ))}
        </div>
      </div>

      <Container className="relative">
        <SectionTitle
          badge="Our Videos"
          title="Watch Our Operations"
          description="See how LogiFlow delivers fast, secure, and reliable logistics services through real operational videos."
        />

        {/* Featured video (first one) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-8 sm:mb-10"
        >
          <div
            onClick={() => handleVideoClick(videos[0])}
            className="group relative cursor-pointer overflow-hidden rounded-xl shadow-large sm:rounded-2xl"
          >
            <div className="relative aspect-[4/5] overflow-hidden sm:aspect-[16/9] lg:aspect-[21/9]">
              <motion.img
                src={videos[0].thumbnail}
                alt={videos[0].title}
                className="h-full w-full object-cover"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.5 }}
              />

              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />

              {/* Play button */}
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex h-14 w-14 items-center justify-center rounded-full bg-white/90 shadow-xl sm:h-20 sm:w-20"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-primary to-secondary shadow-lg sm:h-16 sm:w-16">
                    <Play className="ml-0.5 h-5 w-5 text-white sm:ml-1 sm:h-8 sm:w-8" fill="white" />
                  </div>
                </motion.div>
              </div>

              {/* Featured badge */}
              <div className="absolute top-3 left-3 sm:top-4 sm:left-4">
                <span className="rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-white shadow-md sm:px-4 sm:py-2 sm:text-sm">
                  Featured Video
                </span>
              </div>

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 lg:p-8">
                <h3 className="mb-1.5 text-lg font-bold text-white sm:mb-2 sm:text-2xl lg:text-3xl">
                  {videos[0].title}
                </h3>
                <p className="line-clamp-2 max-w-2xl text-sm text-white/80 sm:line-clamp-none sm:text-base">
                  {videos[0].description}
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Video grid (remaining videos) */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {videos.slice(1).map((video, index) => (
            <VideoCard
              key={video.id}
              video={video}
              index={index}
              onClick={() => handleVideoClick(video)}
            />
          ))}
        </div>

        {/* Video count */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-8 text-center sm:mt-10"
        >
          <p className="text-sm text-brand-body">
            {videos.length} operational videos available
          </p>
        </motion.div>
      </Container>

      {/* Video modal */}
      <VideoModal isOpen={isModalOpen} video={selectedVideo} onClose={handleCloseModal} />
    </section>
  );
};

export default VideoGallery;