const { MongoClient } = require('mongodb');

async function verifyDatabase() {
  try {
    const client = new MongoClient(process.env.MONGO_URL || 'mongodb://localhost:27017');
    await client.connect();
    
    const db = client.db('qa_portfolio');
    
    // Check contact submissions
    const contactCount = await db.collection('contact_submissions').countDocuments();
    console.log(`Contact submissions in database: ${contactCount}`);
    
    if (contactCount > 0) {
      const latestSubmission = await db.collection('contact_submissions').findOne({}, { sort: { submittedAt: -1 } });
      console.log('Latest contact submission:', {
        name: latestSubmission.name,
        email: latestSubmission.email,
        submittedAt: latestSubmission.submittedAt,
        status: latestSubmission.status
      });
    }
    
    // Check newsletter subscriptions
    const newsletterCount = await db.collection('newsletter_subscribers').countDocuments();
    console.log(`Newsletter subscriptions in database: ${newsletterCount}`);
    
    if (newsletterCount > 0) {
      const latestSubscription = await db.collection('newsletter_subscribers').findOne({}, { sort: { subscribedAt: -1 } });
      console.log('Latest newsletter subscription:', {
        email: latestSubscription.email,
        subscribedAt: latestSubscription.subscribedAt,
        status: latestSubscription.status
      });
    }
    
    await client.close();
    console.log('✅ Database verification completed successfully');
    
  } catch (error) {
    console.error('❌ Database verification failed:', error.message);
  }
}

verifyDatabase();