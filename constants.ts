import { Era, User } from './types';

export const CURRENT_USER: User = {
  name: "학생",
  avatarUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCHQ9ROVKXYeF4RqbKL41Docux7oQqbITBrKk051dJpmZ2vX_PfHaiqXOmF8OFHA-tHTnJum2e3KpJ5M38mz1LPEEgvXwjfp1Swm_COftGxnXP-4608Uces1hWCrwuZy-ToRsfmL6mY_Ee9w7LKGGVsRl3w7Q-BVVCg1r9bQbEkakPycEaisVUek9ZH__Rp6fjI0XYrjTcNcyiDUqBaM9yd3Bpxqcowi2P3CXV4ktbMj0Xg_60aKz_skjI3AMovP-S9vSfhCQVmGxU",
  overallMastery: 45
};

export const ERAS: Era[] = [
  {
    id: "prehistoric",
    title: "선사 시대",
    subtitle: "고조선과 청동기",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCeQtnFkNas1emJ2FvoajsJ6G_959kAFvrLjRCUm5dXFzKLeet0D9geTNcKHmQGJAFfoYKjALSttEpY9kPPWsyEOqSUjFuMChMoHrkPFOjHGtkC2CCWgCDTsB_2T9KI-KKVoTJk-1Tx9FLzop_S20ioyZc7fQIxKRP9vqOToESTIDL3jHJOVSXgikjmvRhAoso8E36Ll4-c5OZuHBK92H7Xlcf-pSDqOqyfaeJdBHS3yGyRzGUpZjb7CsUBTpqqYnaP35fPLbjmcFI",
    iconName: "terrain",
    progress: 15,
    isStarted: true
  },
  {
    id: "three-kingdoms",
    title: "삼국 시대",
    subtitle: "고구려, 백제, 신라",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCdaj9SEhSU-2Bkrcx6L_LFv5dPAkBZ9Pbrim3dcSqVzptsjtqTUQx1LhkCMzRywCbRvk7_Ez0eMOFCh_FPUq17EjAJNZp0tj0U1lAdg8yRP9gm2Q7aKa8B3j0L2g_JlmPeSg1GWubPrNOC3wKjDp8R1GMch4GFfQvkHxwg9xEcEUIjjKpz8i3vHuSMku9pHi5PYMVyMO2pWZO6sdXslwaN1jcWk5edtFWMDssl1CScf06wSIWqPxld9VUgl3uEmtRmMfaD2Fi-z3E",
    iconName: "fort",
    progress: 40,
    isStarted: true
  },
  {
    id: "goryeo",
    title: "고려 시대",
    subtitle: "불교 국가와 예술",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCdeTsOnwKklfY7Wb3P0BKvR810joijP2-aRUXtcUPhYcX45uclHw1ih8Z55ZYkx7792KfPNCY4W5MXBxjXoja6HCshFDOnYbI27fmEz81mbzIoMEGEoB56m_011egz8GXNO0b9ma2tmG53JSDkbTWIqxWieCdqlkFiz7MBGnHCiqT6uKWpuiTH-LeuwXip4YtJtKpFr9naNvIPUVfTGU1Cx5rTUuTIe97S8p0PeQcc_ZOq-c37Y2qFKVke9kS-7rk6YDw5GwCcwyw",
    iconName: "temple_buddhist",
    progress: 80,
    isStarted: true
  },
  {
    id: "joseon",
    title: "조선 시대",
    subtitle: "유교와 한글",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuD-XejpyNukpE7CVOr5I05ULsqqQwbfRw2MEt8YUcLUHuzhvQyLLpMDPtmlfzZ3EljlAWRIi_Ygb_MlpShPRMhDr9XQQfngWa5-QNsAUWfELO5FX6ZfdvwbhBrGVUYoeQEuN3Y3Y-hr3ymcW0n_42NIgGb_znnlp3uK_c4p_nPjW5OHE4lQhxR8GyFJPBqXb32PpBZZfGC1pvijxCI6HuS4OaWem_mSsTPkKilu5gQMXBZe690x21AlEOiF7nZIleY1T-NV0i9UspA",
    iconName: "local_library",
    progress: 10,
    isStarted: true
  },
  {
    id: "modern",
    title: "근현대",
    subtitle: "독립과 발전",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCTX6IWAdHpH1yMupCgBGu5MPI1gfiG2d6fFlvrVwY1RqEw_nnbI3gZ0tLnbeIBd4dqIJZmHKVcIiyH7NbpbyQGRyforvcpQS-4FGpz-BAWJa5tXBkLC02LHt0XMHRbf3bKip6bAtZrTeXdXgAZv-G2KLgDGbN_AClybEaa1F0N5GL7mNClLpWbhac0mEEfH3wZWe4RfGpnITAVMZcSR7UrI-YRhF-Z6neP93mi2aFPfKGs5dEk_p-dBoE2GnpoJ3Q9M25bG8lQOko",
    iconName: "apartment",
    progress: 0,
    isStarted: false
  }
];