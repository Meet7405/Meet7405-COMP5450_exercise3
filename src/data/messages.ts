// Local mock data: directories + their stored messages
// Same six categories as the exercise (You, Home, Love, Family, Friends, School)
import { ComponentProps } from 'react';
import { Ionicons } from '@expo/vector-icons';

type IoniconName = ComponentProps<typeof Ionicons>['name'];

export type Directory = {
  id: string;
  title: string;
  icon: IoniconName;
  color: string;
};

export type Message = {
  id: string;
  sender: string;
  text: string;
  time: string;
  mine: boolean;
};

export const DIRECTORIES: Directory[] = [
  { id: 'you', title: 'You', icon: 'sparkles', color: '#FF7A59' },
  { id: 'home', title: 'Home', icon: 'home', color: '#2BB7A3' },
  { id: 'love', title: 'Love', icon: 'heart', color: '#FF5E8A' },
  { id: 'family', title: 'Family', icon: 'happy', color: '#7C6BD6' },
  { id: 'friends', title: 'Friends', icon: 'balloon', color: '#FF9F45' },
  { id: 'school', title: 'School', icon: 'school', color: '#3DA8E8' },
];

export const MESSAGES: Record<string, Message[]> = {
  you: [
    { id: '1', sender: 'Pep Talk', text: 'You woke up early. Tiny win, big energy. ⚡', time: '07:02', mine: false },
    { id: '2', sender: 'Me', text: 'Coffee first, world domination second.', time: '07:09', mine: true },
    { id: '3', sender: 'Wishlist', text: 'Save up for those running shoes 👟', time: '10:48', mine: false },
    { id: '4', sender: 'Me', text: 'Skipping one takeout = halfway there!', time: '10:51', mine: true },
    { id: '5', sender: 'Me', text: 'Note to self: text Grandma back 💌', time: '15:20', mine: true },
  ],
  home: [
    { id: '1', sender: 'Mom', text: 'I made too many cookies again 🍪 come grab some', time: '16:30', mine: false },
    { id: '2', sender: 'Me', text: 'On my way, do NOT let Dad eat them all', time: '16:33', mine: true },
    { id: '3', sender: 'Dad', text: 'Too late 😎', time: '16:35', mine: false },
    { id: '4', sender: 'Me', text: 'Betrayal. Pure betrayal.', time: '16:36', mine: true },
  ],
  love: [
    { id: '1', sender: 'Sunny', text: 'Thinking about you and that taco place 🌮', time: '13:14', mine: false },
    { id: '2', sender: 'Me', text: 'Same! Friday night, our booth?', time: '13:18', mine: true },
    { id: '3', sender: 'Sunny', text: 'Already counting down 🥹💕', time: '13:20', mine: false },
    { id: '4', sender: 'Me', text: "I'll bring the playlist, you bring the giggles", time: '13:22', mine: true },
  ],
  family: [
    { id: '1', sender: 'Auntie', text: 'Cousin reunion at the lake! 🛶 who is in?', time: '11:00', mine: false },
    { id: '2', sender: 'Me', text: 'ME. I call the kayak first 🚣', time: '11:04', mine: true },
    { id: '3', sender: 'Lil Bro', text: 'I am bringing the marshmallows 🔥', time: '11:30', mine: false },
    { id: '4', sender: 'Me', text: 'Now THIS is a plan. See you all there!', time: '11:33', mine: true },
  ],
  friends: [
    { id: '1', sender: 'Mia', text: 'Karaoke night?? I have a song picked already 🎤', time: '19:45', mine: false },
    { id: '2', sender: 'Me', text: 'Only if you do the high note again 😂', time: '19:47', mine: true },
    { id: '3', sender: 'Leo', text: 'Pizza first, singing after. Non-negotiable 🍕', time: '19:50', mine: false },
    { id: '4', sender: 'Me', text: 'Wise man. Booking the booth now 🎉', time: '19:52', mine: true },
  ],
  school: [
    { id: '1', sender: 'Study Squad', text: 'Library, 3pm, snacks included 📚🍫', time: '12:10', mine: false },
    { id: '2', sender: 'Me', text: 'Saving a seat for me? I bring highlighters', time: '12:14', mine: true },
    { id: '3', sender: 'Prof.', text: 'Great work on the last quiz, everyone! ⭐', time: '14:05', mine: false },
    { id: '4', sender: 'Me', text: 'Celebration boba is mandatory 🧋', time: '14:08', mine: true },
  ],
};
