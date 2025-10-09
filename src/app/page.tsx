import LoginForm from '../components/LoginForm';

export default function Home() {
  return (
    <div className='bg-gray-50 pb-24'>
      <div className='mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='mt-16 flex justify-center'>
          <LoginForm />
        </div>
      </div>
    </div>
  );
}
