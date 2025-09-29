export default function HomePage() {
  return (
    <div className="text-center">
      <h2 className="text-3xl font-bold mb-4">Welcome to My School</h2>
      <p className="text-lg mb-6">
        Providing quality education to build a bright future.
      </p>
      <div className="grid md:grid-cols-3 gap-6 mt-6">
        <div className="p-4 border rounded-lg shadow">
          <h3 className="font-bold text-xl">Primary Section</h3>
          <p>Building strong foundations for young learners.</p>
        </div>
        <div className="p-4 border rounded-lg shadow">
          <h3 className="font-bold text-xl">High School</h3>
          <p>Focused on academic excellence and discipline.</p>
        </div>
        <div className="p-4 border rounded-lg shadow">
          <h3 className="font-bold text-xl">Extra Curricular</h3>
          <p>Sports, arts, and activities for all-round development.</p>
        </div>
      </div>
    </div>
  );
}
