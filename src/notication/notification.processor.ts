import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Job } from 'bullmq';

@Processor('notification')
export class NotificationProcessor extends WorkerHost {

    async process(job: Job) {
        console.log('Processing job:', job.name);
        console.log('Job data:', job.data);
        console.log('Attempt:', job.attemptsMade + 1);

        await new Promise(resolve => setTimeout(resolve, 4000));

    }

}