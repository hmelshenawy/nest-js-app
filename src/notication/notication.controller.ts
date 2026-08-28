import { Controller } from '@nestjs/common';
import { NoticationService } from './notication.service';

@Controller('notication')
export class NoticationController {
  constructor(private readonly noticationService: NoticationService) {}
}
