import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Employee } from '../../employees/entities/employee.entity';

@Entity('locations')
export class Location {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'employee_id' })
  employeeId: number;

  @ManyToOne(() => Employee, (employee) => employee.locations)
  @JoinColumn({ name: 'employee_id' })
  employee: Employee;

  @Column({ type: 'float' })
  latitude: number;

  @Column({ type: 'float' })
  longitude: number;

  @Column({ type: 'geography', spatialFeatureType: 'Point', srid: 4326 })
  location: string; // Stored as WKT: POINT(longitude latitude)

  @Column({ type: 'float', nullable: true })
  accuracy: number; // GPS accuracy in meters

  @Column({ type: 'float', nullable: true })
  altitude: number;

  @Column({ type: 'float', nullable: true })
  speed: number; // in m/s

  @Column({ type: 'float', nullable: true })
  heading: number; // in degrees

  @Column({ type: 'timestamp with time zone' })
  timestamp: Date;

  @Column({ name: 'battery_level', type: 'int', nullable: true })
  batteryLevel: number; // 0-100

  @Column({ name: 'is_moving', default: false })
  isMoving: boolean;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;
}
