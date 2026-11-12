import React from 'react';
import {Composition, registerRoot, staticFile} from 'remotion';
import {EpisodeVideo, FPS, type EpisodeProps} from './Episode';
import {Thumbnail, type ThumbProps} from './Thumbnail';
import {ENDSCREEN_FRAMES, EndScreen, EndCTA, OUTRO_FRAMES, SUBSCRIBE_FRAMES, SubscribeCTA} from './cta';

const defaults: EpisodeProps = {slug: 'iron-man', timing: {beats: [], total: 10, music: false}};

function Root() {
  return (
    <>
      <Composition id="episode" component={EpisodeVideo} width={1920} height={1080} fps={FPS} durationInFrames={FPS * 10} defaultProps={defaults}
        calculateMetadata={({props}) => ({durationInFrames: Math.ceil(props.timing.total * FPS)})} />
      {/* Reusable calls to action (src/series/cta.tsx). */}
      <Composition id="cta-subscribe" component={SubscribeCTA} width={1920} height={1080} fps={FPS} durationInFrames={SUBSCRIBE_FRAMES} defaultProps={{}} />
      <Composition id="cta-outro" component={EndCTA} width={1920} height={1080} fps={FPS} durationInFrames={OUTRO_FRAMES} defaultProps={{}} />
      <Composition id="cta-endscreen" component={EndScreen} width={1920} height={1080} fps={FPS} durationInFrames={ENDSCREEN_FRAMES} defaultProps={{logo: staticFile('series/assets/logo.png'), next: 'The Incredible Hulk (2008)'}} />
      <Composition id="thumb" component={Thumbnail} width={1280} height={720} fps={FPS} durationInFrames={1}
        defaultProps={{slug: 'iron-man', image: 'still-suit-up', kicker: "Marvel's", lines: ['Biggest', 'Gamble'], position: '50% 25%'} satisfies ThumbProps} />
    </>
  );
}
registerRoot(Root);
